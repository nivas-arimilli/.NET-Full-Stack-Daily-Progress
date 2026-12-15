import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { HomeComponent } from './components/home/home.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, HomeComponent, FooterComponent],
  template: `
    <app-header></app-header>
    <main>
      <app-home></app-home>
    </main>
    <app-footer></app-footer>
  `,
  styleUrl: './app.component.css'
})
export class AppComponent {}
