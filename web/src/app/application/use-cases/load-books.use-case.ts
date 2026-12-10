import { Injectable, inject } from '@angular/core';
import { catchError, finalize, of, tap } from 'rxjs';
import { BookRepository } from '../../domain/repositories';
import { BookStoreState } from '../state/book-store.state';

@Injectable({ providedIn: 'root' })
export class LoadBooksUseCase {
  private readonly bookRepo = inject(BookRepository);
  private readonly state = inject(BookStoreState);

  execute(): void {
    this.state.isLoading.set(true);
    this.state.error.set(null);

    let queryParams = this.state.queryParams();
    console.log('LoadBooksUseCase: Executing with query params', queryParams);

    this.bookRepo
      .getBooks(this.state.queryParams())
      .pipe(
        tap((result) => {
          console.log('LoadBooksUseCase: Loaded books', result);
          this.state.books.set(result.items);
          this.state.totalCount.set(result.totalCount);
        }),
        catchError((err) => {
          console.error('LoadBooksUseCase: Error loading books', err);
          this.state.error.set(err?.message ?? 'Failed to load books.');
          return of(null);
        }),
        finalize(() => this.state.isLoading.set(false))
      )
      .subscribe();
  }
}