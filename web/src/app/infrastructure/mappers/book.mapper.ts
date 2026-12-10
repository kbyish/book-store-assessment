import { Book, PagedResult } from '../../domain/models';
import { BookDto, PagedBooksResponseDto } from '../dtos/book.dto';

export class BookMapper {
  static toDomain(dto: BookDto): Book {
    return {
      id: String(dto.id),
      title: dto.title,
      author: dto.author,
      isbn: dto.isbn,
      publishedYear: dto.publishedYear ?? null,
      coverUrl: dto.coverUrl ?? null,
      openLibraryKey: dto.openLibraryKey,
      description: dto.description ?? null,
      genre: dto.genre,
      price: Number(dto.price),
      stock: Number(dto.stock ?? 0),
    };
  }

  //static toPagedDomain(dto: PagedBooksResponseDto): PagedResult<Book> {
  static toPagedDomain(dto: []): PagedResult<Book> {

    console.log('BookMapper.toPagedDomain: dto = ', dto);
   // api response = [{id: '0dc8b026-61d4-4229-9d35-6621de3808fb', title: 'Clean Architecture', author: 'Robert C. Martin', genre: 'Science', price: 49.99}]

    return {
      items: dto,
      totalCount: dto.length,
      page: 1 ,
      pageSize: 6 ,
    };
  }
}
