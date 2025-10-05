import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-collections',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <h1>Collections Page</h1>
    <router-outlet></router-outlet>
  `,
  styles: [`h1 { text-align: center; margin-top: 20px; }`]
})
export class Collections {}
