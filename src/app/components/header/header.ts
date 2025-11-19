import { Component } from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {Button, ButtonModule} from 'primeng/button';



@Component({
  selector: 'app-header',
  imports: [MatIconModule, Button],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

}
