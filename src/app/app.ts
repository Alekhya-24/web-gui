import { Component } from '@angular/core';
import { ChartsComponent } from './charts/charts';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ChartsComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
