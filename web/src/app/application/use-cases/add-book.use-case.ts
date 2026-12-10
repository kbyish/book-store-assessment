import { Injectable, inject } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { AddBookCommand, Book } from '../../domain/models';
import { BookRepository } from '../../domain/repositories';
import { LoadBooksUseCase } from './load-books.use-case';

@Injectable({ providedIn: 'root' })
export class AddBookUseCase {
  private readonly bookRepo = inject(BookRepository);
  private readonly loadBooks = inject(LoadBooksUseCase);

  execute(command: AddBookCommand): Observable<Book> {
    return this.bookRepo.addBook(command).pipe(
      tap(() => this.loadBooks.execute())
    );
  }
}