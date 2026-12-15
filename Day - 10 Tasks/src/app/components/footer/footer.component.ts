import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="site-footer">
      <p>© {{ currentYear }} Student App. All rights reserved.</p>
      <p>Built while learning Angular.</p>
    </footer>
  `,
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
