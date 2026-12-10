import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { ConfirmationService, MessageService } from 'primeng/api';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';
import { BookRepository, CatalogRepository } from './domain/repositories';
import { HttpBookRepository } from './infrastructure/repositories/http-book.repository';
import { HttpCatalogRepository } from './infrastructure/repositories/http-catalog.repository';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideHttpClient(withFetch()),
    providePrimeNG({
      theme: {
        preset: Aura,
        options: {
          cssLayer: {
            name: 'primeng',
            order: 'theme, base, primeng',
          },
        },
      },
    }),
    ConfirmationService,
    MessageService,
    { provide: BookRepository, useClass: HttpBookRepository },
    { provide: CatalogRepository, useClass: HttpCatalogRepository },
  ],
};
