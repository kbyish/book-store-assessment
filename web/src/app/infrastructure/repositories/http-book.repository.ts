import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  AddBookCommand,
  Book,
  BookQueryParams,
  PagedResult,
  UpdateBookCommand,
} from '../../domain/models';
import { BookRepository } from '../../domain/repositories';
import { BookDto, PagedBooksResponseDto } from '../dtos/book.dto';
import { BookMapper } from '../mappers/book.mapper';

@Injectable()
export class HttpBookRepository extends BookRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/api/books`;

  getBooks(query?: BookQueryParams): Observable<PagedResult<Book>> {
    let params = new HttpParams();

    if (query?.genre) params = params.set('genre', query.genre);
    if (query?.page) params = params.set('page', query.page);
    if (query?.pageSize) params = params.set('pageSize', query.pageSize);
    if (query?.sortField) params = params.set('sortField', query.sortField);
    if (query?.sortOrder) params = params.set('sortOrder', query.sortOrder);

    return this.http
      .get<[]>(this.baseUrl, { params })
     .pipe(map(BookMapper.toPagedDomain));
     //.pipe();
  }

  getBookById(id: string): Observable<Book> {
    return this.http
      .get<BookDto>(`${this.baseUrl}/${id}`)
      .pipe(map(BookMapper.toDomain));
  }

  addBook(command: AddBookCommand): Observable<Book> {
    return this.http
      .post<BookDto>(this.baseUrl, command)
      .pipe(map(BookMapper.toDomain));
  }

  updateBook(id: string, command: UpdateBookCommand): Observable<Book> {
    return this.http
      .put<BookDto>(`${this.baseUrl}/${id}`, command)
      .pipe(map(BookMapper.toDomain));
  }

  deleteBook(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
