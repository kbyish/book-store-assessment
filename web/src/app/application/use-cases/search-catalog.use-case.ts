import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { CatalogItem } from '../../domain/models';
import { CatalogRepository } from '../../domain/repositories';

@Injectable({ providedIn: 'root' })
export class SearchCatalogUseCase {
  private readonly catalogRepo = inject(CatalogRepository);

  execute(query: string): Observable<CatalogItem[]> {
    const trimmed = query.trim();
    if (!trimmed) {
      return of([]);
    }
    return this.catalogRepo.search(trimmed);
  }
}