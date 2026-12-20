import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ShowService } from '../services/show.service';
import { Show } from '../models/show.model';
import { RatingStatusPipe } from '../pipes/rating-status.pipe';
import { RuntimeFormatPipe } from '../pipes/runtime-format.pipe';
import { GenreFormatPipe } from '../pipes/genre-format.pipe';
import { ShowStatusPipe } from '../pipes/show-status.pipe';
import { ShortDescriptionPipe } from '../pipes/short-description.pipe';

@Component({
  standalone: true,
  imports: [RouterLink, RatingStatusPipe, RuntimeFormatPipe, GenreFormatPipe, ShowStatusPipe, ShortDescriptionPipe],
  template: `<main class="container page-shell py-5">
    <a routerLink="/shows" class="btn btn-outline-secondary btn-sm mb-4">← Back to shows</a>
    @if (loading) {<div class="text-center py-5"><div class="spinner-border text-primary"></div><p class="muted mt-3">Loading show details...</p></div>}
    @else if (error) {<div class="alert alert-danger">{{ error }}</div>}
    @else if (show) {<div class="row g-5 align-items-start">
      <div class="col-md-4">@if (show.image?.original || show.image?.medium) {<img class="detail-poster" [src]="show.image?.original || show.image?.medium" [alt]="show.name">} @else {<div class="poster-placeholder rounded-4">▶</div>}</div>
      <div class="col-md-8"><span class="badge bg-primary-subtle text-primary mb-2">TV SERIES</span><h1 class="display-5 fw-bold">{{ show.name }}</h1>
        <div class="d-flex flex-wrap gap-2 mb-3"><span class="badge bg-dark">{{ show.status | showStatus }}</span><span class="badge bg-secondary">{{ show.language || 'Language N/A' }}</span><span class="badge bg-warning text-dark">★ {{ show.rating?.average ?? 'Not rated' }}</span></div>
        <p class="text-primary fw-semibold">{{ show.genres | genreFormat }}</p>
        <div class="description fs-6 lh-lg mb-4">{{ show.summary | shortDescription:1000 }}</div>
        <div class="row g-3 mb-4">
          <div class="col-6 col-lg-3"><div class="bg-white rounded-3 p-3 h-100"><div class="small muted">Rating</div><strong>{{ show.rating?.average ?? 'N/A' }}</strong><div class="small muted">{{ show.rating?.average | ratingStatus }}</div></div></div>
          <div class="col-6 col-lg-3"><div class="bg-white rounded-3 p-3 h-100"><div class="small muted">Runtime</div><strong>{{ (show.averageRuntime || show.runtime) | runtimeFormat }}</strong></div></div>
          <div class="col-6 col-lg-3"><div class="bg-white rounded-3 p-3 h-100"><div class="small muted">Premiered</div><strong>{{ show.premiered ? (show.premiered | date:'dd-MM-yyyy') : 'N/A' }}</strong></div></div>
          <div class="col-6 col-lg-3"><div class="bg-white rounded-3 p-3 h-100"><div class="small muted">Status</div><strong>{{ show.status || 'N/A' }}</strong></div></div>
        </div>
        <div class="d-flex flex-wrap gap-2"><a class="btn btn-primary btn-lg" [routerLink]="['/shows', show.id, 'episodes']">View Episodes →</a>@if (show.officialSite) {<a class="btn btn-outline-primary btn-lg" [href]="show.officialSite" target="_blank" rel="noopener">Official Website ↗</a>}</div>
      </div></div>}
  </main>`
})
export class ShowDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute); private service = inject(ShowService);
  show: Show | null = null; loading = true; error = '';
  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!Number.isFinite(id) || id <= 0) { this.error = 'Invalid show ID.'; this.loading = false; return; }
    this.service.getShowById(id).subscribe({ next: data => { this.show = data; this.loading = false; }, error: () => { this.error = 'Unable to load show details.'; this.loading = false; } });
  }
}