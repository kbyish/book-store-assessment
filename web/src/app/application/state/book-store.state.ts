import { Injectable, computed, signal } from '@angular/core';
import { Book, BookQueryParams, GenreFilter } from '../../domain/models';

@Injectable({ providedIn: 'root' })
export class BookStoreState {
  // Filter, pagination, and sorting signals
  readonly selectedGenre = signal<GenreFilter>('All');
  readonly page = signal<number>(1);
  readonly pageSize = signal<number>(10);
  readonly sortField = signal<BookQueryParams['sortField']>('title');
  readonly sortOrder = signal<BookQueryParams['sortOrder']>('asc');

  // Data & async UI state signals
  readonly books = signal<Book[]>([]);
  readonly totalCount = signal<number>(0);
  readonly isLoading = signal<boolean>(false);
  readonly error = signal<string | null>(null);

  // Derived query object consumed by LoadBooksUseCase
  readonly queryParams = computed<BookQueryParams>(() => {
    const genre = this.selectedGenre();
    return {
      genre: genre === 'All' ? undefined : genre,
      page: this.page(),
      pageSize: this.pageSize(),
      sortField: this.sortField(),
      sortOrder: this.sortOrder(),
    };
  });

  setGenre(genre: GenreFilter): void {
    this.selectedGenre.set(genre);
    this.page.set(1); // Reset to first page when filter changes
  }

  setPagingAndSort(
    page: number,
    pageSize: number,
    sortField?: BookQueryParams['sortField'],
    sortOrder?: BookQueryParams['sortOrder']
  ): void {
    this.page.set(page);
    this.pageSize.set(pageSize);
    if (sortField) this.sortField.set(sortField);
    if (sortOrder) this.sortOrder.set(sortOrder);
  }
}