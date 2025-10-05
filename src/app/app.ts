import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgIf],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  menuActive = false; // hamburger menu
  isCollectionsOpen = false; // collections dropdown

  toggleMenu(): void {
    this.menuActive = !this.menuActive;
  }

  toggleCollections(): void {
    this.isCollectionsOpen = !this.isCollectionsOpen;
  }

  closeMenu(): void {
    this.isCollectionsOpen = false;
    this.menuActive = false;
  }
}
