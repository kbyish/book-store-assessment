import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';
import { TableLazyLoadEvent, TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { BookStoreState } from '../../../application/state/book-store.state';
import { DeleteBookUseCase } from '../../../application/use-cases/delete-book.use-case';
import { LoadBooksUseCase } from '../../../application/use-cases/load-books.use-case';
import { Book, BookQueryParams } from '../../../domain/models';
import { EditBookDialog } from '../../features/books/edit-book-dialog/edit-book-dialog';

@Component({
  selector: 'app-body',
  imports: [
    CurrencyPipe,
    TableModule,
    ButtonModule,
    TagModule,
    TooltipModule,
    MessageModule,
    EditBookDialog,
  ],
  templateUrl: './body.html',
})
export class Body implements OnInit {
  protected readonly state = inject(BookStoreState);
  private readonly loadBooks = inject(LoadBooksUseCase);
  private readonly deleteBook = inject(DeleteBookUseCase);
  private readonly confirmationService = inject(ConfirmationService);
  private readonly messageService = inject(MessageService);

  protected readonly editingBook = signal<Book | null>(null);
  protected readonly isEditDialogOpen = signal(false);

  ngOnInit(): void {
    this.loadBooks.execute();
  }

  protected onLazyLoad(event: TableLazyLoadEvent): void {
    const rows = event.rows ?? this.state.pageSize();
    const first = event.first ?? 0;
    const page = Math.floor(first / rows) + 1;

    const sortField = (event.sortField as BookQueryParams['sortField']) ?? this.state.sortField();
    const sortOrder: BookQueryParams['sortOrder'] = event.sortOrder === -1 ? 'desc' : 'asc';

    this.state.setPagingAndSort(page, rows, sortField, sortOrder);
    this.loadBooks.execute();
  }

  protected openEdit(book: Book): void {
    this.editingBook.set(book);
    this.isEditDialogOpen.set(true);
  }

  protected confirmDelete(book: Book): void {
    this.confirmationService.confirm({
      header: 'Delete Book',
      message: `Remove "${book.title}" from your store inventory?`,
      icon: 'pi pi-exclamation-triangle',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.deleteBook.execute(book.id).subscribe({
          next: () =>
            this.messageService.add({
              severity: 'success',
              summary: 'Deleted',
              detail: `"${book.title}" was removed from the store.`,
            }),
          error: () =>
            this.messageService.add({
              severity: 'error',
              summary: 'Delete Failed',
              detail: 'Could not delete the book. Please try again.',
            }),
        });
      },
    });
  }
}
