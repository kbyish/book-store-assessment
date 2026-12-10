import { Genre } from './genre.model';

export interface Book {
  id: string; // Supports GUID (or stringified int) from the .NET API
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

/**
 * Payload sent when persisting a selected Open Library book + store fields (POST /api/books)
 */
export interface AddBookCommand {
  title: string;
  author: string;
  isbn: string;
  publishedYear: number | null;
  coverUrl: string | null;
  openLibraryKey: string;
  description?: string | null;
  genre: Genre;
  price: number;
  stock?: number;
}

/**
 * Payload sent when editing store-owned fields only (PUT /api/books/{id})
 */
export interface UpdateBookCommand {
  title: string;
  author: string;
  genre: number;
  price?: number | null;
  stock?: number | null;
  description?: string | null;
}