import { CatalogItem } from '../../domain/models';
import { CatalogItemDto } from '../dtos/catalog-item.dto';

export class CatalogMapper {
  static toDomain(dto: CatalogItemDto): CatalogItem {
    return {
      openLibraryKey: dto.openLibraryKey,
      title: dto.title,
      author: dto.author,
      isbn: dto.isbn,
      publishedYear: dto.publishedYear ?? null,
      coverUrl: dto.coverUrl ?? null,
    };
  }
}
