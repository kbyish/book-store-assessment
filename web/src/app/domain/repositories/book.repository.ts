import { Observable } from 'rxjs';
import {
  AddBookCommand,
  Book,
  BookQueryParams,
  PagedResult,
  UpdateBookCommand,
} from '../models';

export abstract class BookRepository {
  abstract getBooks(params?: BookQueryParams): Observable<PagedResult<Book>>;
  abstract getBookById(id: string): Observable<Book>;
  abstract addBook(command: AddBookCommand): Observable<Book>;
  abstract updateBook(id: string, command: UpdateBookCommand): Observable<Book>;
  abstract deleteBook(id: string): Observable<void>;
}