import { Injectable, inject } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { Book, UpdateBookCommand } from '../../domain/models';
import { BookRepository } from '../../domain/repositories';
import { LoadBooksUseCase } from './load-books.use-case';

@Injectable({ providedIn: 'root' })
export class UpdateBookUseCase {
  private readonly bookRepo = inject(BookRepository);
  private readonly loadBooks = inject(LoadBooksUseCase);

  execute(id: string, command: UpdateBookCommand): Observable<Book> {
    return this.bookRepo.updateBook(id, command).pipe(
      tap(() => this.loadBooks.execute())
    );
  }
}
