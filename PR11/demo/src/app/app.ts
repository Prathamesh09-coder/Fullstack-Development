import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <h1>Angular Routing + Service Demo</h1>

    <!-- Navigation -->
    <nav>
      <a routerLink="/">Home</a> |
      <a routerLink="/about">About</a>
    </nav>

    <hr>

    <!-- Routed pages will load here -->
    <router-outlet></router-outlet>
  `
})
export class AppComponent {}