import { Component } from '@angular/core';
import {Header} from '../components/header/header';
import { Calendar } from "../components/calendar/calendar";

@Component({
  selector: 'app-template1',
  imports: [
    Header,
    Calendar
],
  templateUrl: './template1.html',
  styleUrl: './template1.css',
})
export class Template1 {

}
