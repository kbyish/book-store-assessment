import { Injectable, inject } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { BookRepository } from '../../domain/repositories';
import { LoadBooksUseCase } from './load-books.use-case';

@Injectable({ providedIn: 'root' })
export class DeleteBookUseCase {
  private readonly bookRepo = inject(BookRepository);
  private readonly loadBooks = inject(LoadBooksUseCase);

  execute(id: string): Observable<void> {
    return this.bookRepo.deleteBook(id).pipe(
      tap(() => this.loadBooks.execute())
    );
  }
}
