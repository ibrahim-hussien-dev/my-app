import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {
  readonly highlights: string[] = [
    'MongoDB-driven APIs',
    'Express and Node backend architecture',
    'Angular front-end workflows',
    'React component ecosystems',
  ];
}
