import { Observable } from 'rxjs';
import { CatalogItem } from '../models';

export abstract class CatalogRepository {
  abstract search(query: string): Observable<CatalogItem[]>;
}
