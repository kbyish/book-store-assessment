import { Component, inject } from '@angular/core';
import { BookStoreState } from '../../../application/state/book-store.state';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly state = inject(BookStoreState);
  protected readonly currentYear = new Date().getFullYear();
}
