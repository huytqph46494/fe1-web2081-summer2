import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  name = 'Trịnh Quốc Huy';
  age = 22;

  handleClick(): void {
    alert('đã click button');
  }
}
