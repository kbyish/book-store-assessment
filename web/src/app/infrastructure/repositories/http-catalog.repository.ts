import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '..//../../environments/environment';
import { CatalogItem } from '../../domain/models';
import { CatalogRepository } from '../../domain/repositories';
import { CatalogItemDto } from '../dtos/catalog-item.dto';
import { CatalogMapper } from '../mappers/catalog.mapper';

@Injectable()
export class HttpCatalogRepository extends CatalogRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/api/catalog`;

  search(query: string): Observable<CatalogItem[]> {
    const params = new HttpParams().set('q', query);
    return this.http
      .get<CatalogItemDto[]>(`${this.baseUrl}/search`, { params })
      .pipe(map((dtos) => dtos.map(CatalogMapper.toDomain)));
  }
}