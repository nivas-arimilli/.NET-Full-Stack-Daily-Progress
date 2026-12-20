import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { ShowService } from '../services/show.service';
import { Episode } from '../models/show.model';
import { RuntimeFormatPipe } from '../pipes/runtime-format.pipe';
import { ShortDescriptionPipe } from '../pipes/short-description.pipe';

@Component({
  standalone: true, imports: [RouterLink, FormsModule, DatePipe, RuntimeFormatPipe, ShortDescriptionPipe],
  template: `<main class="container page-shell py-5">
    <a [routerLink]="['/shows', showId]" class="btn btn-outline-secondary btn-sm mb-4">← Back to Show Details</a>
    <div class="mb-4"><span class="small text-uppercase fw-bold text-primary">Episode guide</span><h1 class="fw-bold mb-1">All Episodes</h1><p class="muted mb-0">Browse episodes and filter by season.</p></div>
    @if (loading) {<div class="text-center py-5"><div class="spinner-border text-primary"></div><p class="muted mt-3">Loading episodes...</p></div>}
    @else if (error) {<div class="alert alert-danger">{{ error }}</div>}
    @else {
      <div class="row mb-4"><div class="col-sm-4 col-md-3"><label for="season" class="form-label fw-semibold">Filter by season</label><select id="season" class="form-select" [(ngModel)]="selectedSeason"><option value="all">All seasons</option>@for (season of seasons; track season) {<option [ngValue]="season">Season {{ season }}</option>}</select></div></div>
      @if (filteredEpisodes.length === 0) {<div class="alert alert-info">No episodes found for this season.</div>}
      <div class="row g-3">@for (episode of filteredEpisodes; track episode.id) {<div class="col-md-6 col-xl-4"><article class="card episode-card h-100 overflow-hidden">
        @if (episode.image?.medium || episode.image?.original) {<img [src]="episode.image?.medium || episode.image?.original" class="w-100" style="height:190px;object-fit:cover" [alt]="episode.name" loading="lazy">}
        <div class="card-body"><div class="d-flex justify-content-between gap-2 mb-2"><span class="badge bg-primary">S{{ episode.season }} · E{{ episode.number ?? '—' }}</span><span class="small muted">{{ episode.airdate ? (episode.airdate | date:'dd-MM-yyyy') : 'Air date N/A' }}</span></div>
          <h5 class="card-title">{{ episode.name }}</h5><p class="small muted">{{ episode.runtime | runtimeFormat }}</p><p class="card-text small">{{ episode.summary | shortDescription:180 }}</p>
        </div></article></div>}</div>
    }
  </main>`
})
export class EpisodesComponent implements OnInit {
  private route = inject(ActivatedRoute); private service = inject(ShowService);
  showId = 0; episodes: Episode[] = []; selectedSeason: number | 'all' = 'all'; loading = true; error = '';
  ngOnInit(): void {
    this.showId = Number(this.route.snapshot.paramMap.get('id'));
    if (!Number.isFinite(this.showId) || this.showId <= 0) { this.error = 'Invalid show ID.'; this.loading = false; return; }
    this.service.getEpisodesByShowId(this.showId).subscribe({ next: data => { this.episodes = data || []; this.loading = false; }, error: () => { this.error = 'Unable to load episodes.'; this.loading = false; } });
  }
  get seasons(): number[] { return [...new Set(this.episodes.map(e => e.season))].sort((a,b) => a-b); }
  get filteredEpisodes(): Episode[] { return this.selectedSeason === 'all' ? this.episodes : this.episodes.filter(e => e.season === Number(this.selectedSeason)); }
}