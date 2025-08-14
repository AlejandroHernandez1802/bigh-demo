import { Component, inject, signal } from '@angular/core';
import { Sagaconnection } from '../app/sagaconnection';

@Component({
  selector: 'home-component',
  standalone: true,
  templateUrl: './home.html',
  styleUrl: '../styles/home.scss'
})
export class Home {
  protected readonly title = signal('bigh_demo');

  sagaConnection: any = null;
  sagaConnectionService = inject(Sagaconnection);
  idParam = '';

  menu: any[] = [];
  loadingMenu = false;
  menuError: string | null = null;

  constructor() {
    
  }
}