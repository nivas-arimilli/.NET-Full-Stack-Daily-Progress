import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <section class="hero" id="home">
      <p class="eyebrow">ANGULAR FUNDAMENTALS</p>
      <h1>Welcome to <span>Student App!</span></h1>
      <p class="intro">
        This is a simple Angular application created to understand components
        and how they work together to build a webpage.
      </p>
      <article class="info-card" id="about">
        <div class="icon">A</div>
        <div>
          <h2>What is Angular?</h2>
          <p>
            Angular is a TypeScript-based web framework used to build dynamic,
            component-based web applications. Components combine a template,
            styles and logic to create reusable parts of the user interface.
          </p>
        </div>
      </article>
    </section>
  `,
  styleUrl: './home.component.css'
})
export class HomeComponent {}
