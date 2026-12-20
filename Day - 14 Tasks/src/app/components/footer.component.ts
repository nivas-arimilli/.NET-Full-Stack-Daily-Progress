import { Component } from '@angular/core';
@Component({
  selector: 'app-footer', standalone: true,
  template: `<footer class="py-4 mt-5"><div class="container d-flex flex-column flex-md-row justify-content-between gap-2 small">
    <span>© {{ year }} TV Series Explorer. Built for learning.</span>
    <span>Show data provided by <a class="link-light text-decoration-underline" href="https://www.tvmaze.com/" target="_blank" rel="noopener">TVmaze</a>.</span>
  </div></footer>`
})
export class FooterComponent { year = new Date().getFullYear(); }