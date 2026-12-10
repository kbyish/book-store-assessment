import { Genre } from './genre.model';

export interface BookQueryParams {
  genre?: Genre;
  page?: number;
  pageSize?: number;
  sortField?: 'title' | 'author' | 'publishedYear' | 'genre' | 'price' | 'stock';
  sortOrder?: 'asc' | 'desc';
}

export interface PagedResult<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
}