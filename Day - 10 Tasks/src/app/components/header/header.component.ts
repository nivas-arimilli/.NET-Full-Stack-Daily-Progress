import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="site-header">
      <a class="brand" href="#" aria-label="Student App home">Student<span>App</span></a>
      <nav aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#about">About Angular</a>
      </nav>
    </header>
  `,
  styleUrl: './header.component.css'
})
export class HeaderComponent {}
