import { Component } from '@angular/core';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { Header } from './presentation/layout/header/header';
import { Body } from './presentation/layout/body/body';
import { Footer } from './presentation/layout/footer/footer';

@Component({
  selector: 'app-root',
  imports: [Header, Body, Footer, ToastModule, ConfirmDialogModule],
  templateUrl: './app.html',
})
export class App {}