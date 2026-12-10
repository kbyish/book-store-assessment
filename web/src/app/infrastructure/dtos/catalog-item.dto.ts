export interface CatalogItemDto {
  openLibraryKey: string;
  title: string;
  author: string;
  isbn: string;
  publishedYear: number | null;
  coverUrl: string | null;
}
