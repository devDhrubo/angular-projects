import { Component, signal } from '@angular/core';
import {Template1} from './template1/template1';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-root',
  imports: [Template1, MatIconModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('template');

}
