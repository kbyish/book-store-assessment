import { Component, effect, inject, input, model, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputNumberModule } from 'primeng/inputnumber';
import { MessageModule } from 'primeng/message';
import { SelectModule } from 'primeng/select';
import { TextareaModule } from 'primeng/textarea';
import { finalize } from 'rxjs';
import { UpdateBookUseCase } from '../../../../application/use-cases/update-book.use-case';
import { Book, GENRE_OPTIONS, Genre } from '../../../../domain/models';

@Component({
  selector: 'app-edit-book-dialog',
  imports: [
    ReactiveFormsModule,
    DialogModule,
    ButtonModule,
    InputNumberModule,
    SelectModule,
    TextareaModule,
    MessageModule,
  ],
  templateUrl: './edit-book-dialog.html',
})
export class EditBookDialog {
  readonly visible = model<boolean>(false);
  readonly book = input<Book | null>(null);

  private readonly fb = inject(FormBuilder);
  private readonly updateBook = inject(UpdateBookUseCase);
  private readonly messageService = inject(MessageService);

  protected readonly genreOptions = GENRE_OPTIONS;
  protected readonly isSaving = signal(false);
  protected readonly saveError = signal<string | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    genre: ['Fiction' as Genre, [Validators.required]],
    price: [0, [Validators.required, Validators.min(0.01)]],
    stock: [0, [Validators.required, Validators.min(0)]],
    description: [''],
  });

  constructor() {
    effect(() => {
      const currentBook = this.book();
      if (currentBook) {
        this.saveError.set(null);
        this.form.reset({
          genre: currentBook.genre,
          price: currentBook.price,
          stock: currentBook.stock,
          description: currentBook.description ?? '',
        });
      }
    });
  }

  protected onSubmit(): void {
    const currentBook = this.book();
    if (!currentBook || this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { genre, price, stock, description } = this.form.getRawValue();
    this.isSaving.set(true);
    this.saveError.set(null);

    this.updateBook
      .execute(currentBook.id, {
        title: currentBook.title,
        author: currentBook.author,
        genre:1,
        price: price ?? null,
        stock: stock ?? null,
        description: description.trim() || null,
      })
      .pipe(finalize(() => this.isSaving.set(false)))
      .subscribe({
        next: (updated) => {
          this.messageService.add({
            severity: 'success',
            summary: 'Book Updated',
            detail: `"${updated.title}" was updated.`,
          });
          this.visible.set(false);
        },
        error: (err) => {
          this.saveError.set(err?.error?.detail ?? 'Failed to update book. Please try again.');
        },
      });
  }
}
