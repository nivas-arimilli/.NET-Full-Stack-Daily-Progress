import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  standalone: true, imports: [RouterLink],
  template: `<main class="container page-shell py-5"><section class="hero my-3">
    <span class="badge bg-light text-dark mb-3 px-3 py-2">DISCOVER YOUR NEXT BINGE</span>
    <h1 class="display-4 fw-bold mb-3">Every great story<br>starts with a show.</h1>
    <p class="fs-5 mb-4">Explore TV series from around the world. Search by title, discover genres, check ratings and dive into episode guides — all powered by TVmaze.</p>
    <a routerLink="/shows" class="btn btn-light btn-lg fw-semibold px-4">Explore TV Shows <span aria-hidden="true">→</span></a>
  </section>
  <div class="row g-4 mt-4">
    <div class="col-md-4"><div class="bg-white rounded-4 p-4 h-100 shadow-sm"><div class="fs-2 mb-2">⌕</div><h5>Find a favourite</h5><p class="muted mb-0">Search a large catalogue of series by name.</p></div></div>
    <div class="col-md-4"><div class="bg-white rounded-4 p-4 h-100 shadow-sm"><div class="fs-2 mb-2">✦</div><h5>Explore details</h5><p class="muted mb-0">Check ratings, genres, status and show information.</p></div></div>
    <div class="col-md-4"><div class="bg-white rounded-4 p-4 h-100 shadow-sm"><div class="fs-2 mb-2">▤</div><h5>Browse episodes</h5><p class="muted mb-0">Explore seasons and episode guides for each series.</p></div></div>
  </div></main>`
})
export class HomeComponent {}