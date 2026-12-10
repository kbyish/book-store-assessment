import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { BookStoreState } from '../../../application/state/book-store.state';
import { LoadBooksUseCase } from '../../../application/use-cases/load-books.use-case';
import { GENRE_OPTIONS, GenreFilter } from '../../../domain/models';
import { AddBookDialog } from '../../features/books/add-book-dialog/add-book-dialog';

@Component({
  selector: 'app-header',
  imports: [FormsModule, SelectModule, ButtonModule, AddBookDialog],
  templateUrl: './header.html',
})
export class Header {
  protected readonly state = inject(BookStoreState);
  private readonly loadBooks = inject(LoadBooksUseCase);

  protected readonly isAddDialogOpen = signal(false);

  protected readonly genreFilterOptions: { label: string; value: GenreFilter }[] = [
    { label: 'All Genres', value: 'All' },
    ...GENRE_OPTIONS,
  ];

  protected onGenreChange(genre: GenreFilter): void {
    this.state.setGenre(genre);
    this.loadBooks.execute();
  }
}
