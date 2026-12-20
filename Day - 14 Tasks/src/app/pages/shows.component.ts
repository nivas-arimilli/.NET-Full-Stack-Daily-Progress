import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ShowService } from '../services/show.service';
import { ShowCardComponent } from '../components/show-card.component';
import { Show } from '../models/show.model';

@Component({
  standalone: true, imports: [FormsModule, ShowCardComponent],
  template: `<main class="container page-shell py-5">
    <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-2 mb-4">
      <div><span class="text-uppercase small fw-bold text-primary">The catalogue</span><h1 class="fw-bold mb-1">Explore TV Shows</h1><p class="muted mb-0">Find your next favourite series.</p></div>
      <span class="badge bg-white text-dark border px-3 py-2">{{ filteredShows.length }} shows</span>
    </div>
    <section class="filter-panel mb-4">
      <div class="row g-3">
        <div class="col-lg-5"><label class="form-label small fw-semibold" for="search">Search by title</label><div class="input-group"><span class="input-group-text bg-white">⌕</span><input id="search" class="form-control" placeholder="Try Batman, Friends, Sherlock..." [(ngModel)]="searchTerm" (ngModelChange)="onSearchChange()"></div></div>
        <div class="col-sm-4 col-lg-2"><label class="form-label small fw-semibold" for="language">Language</label><select id="language" class="form-select" [(ngModel)]="languageFilter"><option value="">All languages</option>@for (lang of languages; track lang) {<option [value]="lang">{{ lang }}</option>}</select></div>
        <div class="col-sm-4 col-lg-2"><label class="form-label small fw-semibold" for="genre">Genre</label><select id="genre" class="form-select" [(ngModel)]="genreFilter"><option value="">All genres</option>@for (genre of genres; track genre) {<option [value]="genre">{{ genre }}</option>}</select></div>
        <div class="col-sm-4 col-lg-3"><label class="form-label small fw-semibold" for="rating">Minimum rating</label><select id="rating" class="form-select" [(ngModel)]="ratingFilter"><option [ngValue]="0">Any rating</option><option [ngValue]="6">6.0+</option><option [ngValue]="7">7.0+</option><option [ngValue]="8">8.0+</option><option [ngValue]="9">9.0+</option></select></div>
        <div class="col-sm-6"><label class="form-label small fw-semibold" for="status">Show status</label><select id="status" class="form-select" [(ngModel)]="statusFilter"><option value="">All statuses</option>@for (status of statuses; track status) {<option [value]="status">{{ status }}</option>}</select></div>
        <div class="col-sm-6 d-flex align-items-end"><button class="btn btn-outline-secondary w-100" (click)="clearFilters()">Clear filters</button></div>
      </div>
    </section>
    @if (loading) {<div class="text-center py-5"><div class="spinner-border text-primary" role="status"><span class="visually-hidden">Loading...</span></div><p class="muted mt-3">Loading TV shows...</p></div>}
    @else if (error) {<div class="alert alert-danger">{{ error }} <button class="btn btn-sm btn-outline-danger ms-2" (click)="loadShows()">Try again</button></div>}
    @else if (filteredShows.length === 0) {<div class="alert alert-info text-center py-4"><h5>No Shows Found</h5><p class="mb-0">Try another search term or adjust your filters.</p></div>}
    @else {<div class="row g-4">@for (show of filteredShows; track show.id) {<div class="col-sm-6 col-lg-4 col-xl-3"><app-show-card [show]="show" /></div>}</div>}
  </main>`
})
export class ShowsComponent implements OnInit {
  private service = inject(ShowService);
  shows: Show[] = []; searchResults: Show[] | null = null;
  searchTerm = ''; languageFilter = ''; genreFilter = ''; statusFilter = ''; ratingFilter = 0;
  loading = false; error = '';
  languages: string[] = []; genres: string[] = []; statuses = ['Running', 'Ended', 'To Be Determined', 'In Development'];
  private searchTimer?: ReturnType<typeof setTimeout>;
  ngOnInit(): void { this.loadShows(); }
  loadShows(): void {
    this.loading = true; this.error = '';
    this.service.getAllShows().subscribe({
      next: data => { this.shows = data || []; this.languages = [...new Set(this.shows.map(s => s.language).filter((v): v is string => !!v))].sort(); this.genres = [...new Set(this.shows.flatMap(s => s.genres || []))].sort(); this.loading = false; },
      error: () => { this.error = 'Unable to load TV shows. Please check your internet connection and try again.'; this.loading = false; }
    });
  }
  onSearchChange(): void {
    if (this.searchTimer) clearTimeout(this.searchTimer);
    const term = this.searchTerm.trim();
    if (!term) { this.searchResults = null; return; }
    this.searchTimer = setTimeout(() => {
      this.loading = true; this.error = '';
      this.service.searchShows(term).subscribe({
        next: results => { this.searchResults = results.map(r => r.show); this.loading = false; },
        error: () => { this.error = 'Search failed. Please try again.'; this.loading = false; }
      });
    }, 350);
  }
  get filteredShows(): Show[] {
    return (this.searchResults ?? this.shows).filter(show =>
      (!this.languageFilter || show.language === this.languageFilter) &&
      (!this.genreFilter || (show.genres || []).includes(this.genreFilter)) &&
      (!this.statusFilter || show.status === this.statusFilter) &&
      ((show.rating?.average ?? 0) >= this.ratingFilter)
    );
  }
  clearFilters(): void { this.searchTerm = ''; this.searchResults = null; this.languageFilter = ''; this.genreFilter = ''; this.statusFilter = ''; this.ratingFilter = 0; }
}