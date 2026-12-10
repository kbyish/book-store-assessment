import { Component, inject, model, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { MessageModule } from 'primeng/message';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { SelectModule } from 'primeng/select';
import { finalize } from 'rxjs';
import { AddBookUseCase } from '../../../../application/use-cases/add-book.use-case';
import { SearchCatalogUseCase } from '../../../../application/use-cases/search-catalog.use-case';
import { CatalogItem, GENRE_OPTIONS, Genre } from '../../../../domain/models';

@Component({
  selector: 'app-add-book-dialog',
  imports: [
    ReactiveFormsModule,
    DialogModule,
    ButtonModule,
    InputTextModule,
    InputNumberModule,
    SelectModule,
    MessageModule,
    ProgressSpinnerModule,
  ],
  templateUrl: './add-book-dialog.html',
})
export class AddBookDialog {
  readonly visible = model<boolean>(false);

  private readonly fb = inject(FormBuilder);
  private readonly searchCatalog = inject(SearchCatalogUseCase);
  private readonly addBook = inject(AddBookUseCase);
  private readonly messageService = inject(MessageService);

  protected readonly genreOptions = GENRE_OPTIONS;

  // Step 1 state: Open Library search
  protected readonly searchControl = this.fb.nonNullable.control('');
  protected readonly searchResults = signal<CatalogItem[]>([]);
  protected readonly isSearching = signal(false);
  protected readonly hasSearched = signal(false);
  protected readonly searchError = signal<string | null>(null);

  // Step 2 state: Selected book + store fields
  protected readonly selectedBook = signal<CatalogItem | null>(null);
  protected readonly isSaving = signal(false);
  protected readonly saveError = signal<string | null>(null);

  protected readonly storeForm = this.fb.nonNullable.group({
    genre: [null as Genre | null, [Validators.required]],
    price: [19.99, [Validators.required, Validators.min(0.01)]],
    stock: [1, [Validators.required, Validators.min(0)]],
  });

  protected onSearch(): void {
    const query = this.searchControl.value.trim();
    if (!query) return;

    this.isSearching.set(true);
    this.searchError.set(null);
    this.hasSearched.set(false);

    this.searchCatalog
      .execute(query)
      .pipe(finalize(() => this.isSearching.set(false)))
      .subscribe({
        next: (items) => {
          this.searchResults.set(items);
          this.hasSearched.set(true);
        },
        error: () => {
          this.searchResults.set([]);
          this.searchError.set('Open Library search failed or timed out. Please try again.');
        },
      });
  }

  protected selectCatalogItem(item: CatalogItem): void {
    this.selectedBook.set(item);
    this.saveError.set(null);
    this.storeForm.reset({
      genre: null,
      price: 19.99,
      stock: 1,
    });
  }

  protected backToSearch(): void {
    this.selectedBook.set(null);
    this.saveError.set(null);
  }

  protected onSubmit(): void {
    const book = this.selectedBook();
    if (!book || this.storeForm.invalid) {
      this.storeForm.markAllAsTouched();
      return;
    }

    const { genre, price, stock } = this.storeForm.getRawValue();
    if (!genre) return;

    this.isSaving.set(true);
    this.saveError.set(null);

    this.addBook
      .execute({
        title: book.title,
        author: book.author,
        isbn: book.isbn,
        publishedYear: book.publishedYear,
        coverUrl: book.coverUrl,
        openLibraryKey: book.openLibraryKey,
        genre,
        price,
        stock,
      })
      .pipe(finalize(() => this.isSaving.set(false)))
      .subscribe({
        next: (saved) => {
          this.messageService.add({
            severity: 'success',
            summary: 'Book Added',
            detail: `"${saved.title}" was added to your store.`,
          });
          this.closeDialog();
        },
        error: (err) => {
          const detail =
            err?.status === 409
              ? 'This book already exists in your store inventory.'
              : (err?.error?.detail ?? 'Failed to save book. Please check your inputs.');
          this.saveError.set(detail);
        },
      });
  }

  protected closeDialog(): void {
    this.visible.set(false);
    this.resetState();
  }

  protected resetState(): void {
    this.searchControl.reset('');
    this.searchResults.set([]);
    this.hasSearched.set(false);
    this.searchError.set(null);
    this.selectedBook.set(null);
    this.saveError.set(null);
    this.storeForm.reset({ genre: null, price: 19.99, stock: 1 });
  }
}
