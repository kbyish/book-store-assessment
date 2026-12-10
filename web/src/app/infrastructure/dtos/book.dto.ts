import { Genre } from '../../domain/models';

export interface BookDto {
  id: string;
  title: string;
  author: string;
  isbn: string;
  publishedYear: number | null;
  coverUrl: string | null;
  openLibraryKey: string;
  description: string | null;
  genre: Genre;
  price: number;
  stock: number;
}

export interface PagedBooksResponseDto {
  items: BookDto[];
  totalCount: number;
  page: number;
  pageSize: number;
}
