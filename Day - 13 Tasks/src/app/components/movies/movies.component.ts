import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Movie, MovieStatus } from '../../models/movie';
import { MOVIES } from '../../data/movies';
import { MovieCardComponent } from '../movie-card/movie-card.component';

@Component({selector:'app-movies',standalone:true,imports:[CommonModule,FormsModule,MovieCardComponent],template:`
<main class="container py-4" id="top">
  <section class="hero mb-4"><div class="position-relative" style="z-index:1"><span class="badge bg-danger mb-3">CINEMA, YOUR WAY</span><h1 class="display-5 fw-bold mb-2">Big stories. <span class="text-warning">Bigger screen.</span></h1><p class="mb-4">Discover the latest movies, explore showtimes and reserve your seat for the perfect movie experience.</p><a href="#movies" class="btn btn-light fw-semibold">Explore Movies <span aria-hidden="true">→</span></a></div></section>
  <div class="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-3"><div><h2 class="section-title mb-1">Now showing & coming soon</h2><p class="muted mb-0">Choose a movie and book your next cinema experience.</p></div><span class="badge rounded-pill text-bg-dark px-3 py-2">{{filteredMovies.length}} movies available</span></div>
  <section class="filter-panel mb-4"><div class="row g-3 align-items-end"><div class="col-12 col-md-4"><label for="language" class="form-label fw-semibold small">Filter by language</label><select id="language" class="form-select" [(ngModel)]="selectedLanguage"><option value="All">All Languages</option><option *ngFor="let language of languages" [value]="language">{{language}}</option></select></div><div class="col-12 col-md-4"><label for="status" class="form-label fw-semibold small">Filter by status</label><select id="status" class="form-select" [(ngModel)]="selectedStatus"><option value="All">All Statuses</option><option *ngFor="let status of statuses" [value]="status">{{status}}</option></select></div><div class="col-12 col-md-4"><label for="search" class="form-label fw-semibold small">Search movies</label><input id="search" class="form-control" type="search" placeholder="Search by movie name or genre" [(ngModel)]="searchTerm"></div></div></section>
  <section id="movies"><div class="row g-4" *ngIf="filteredMovies.length > 0; else emptyState"><div class="col-12 col-sm-6 col-lg-4 col-xl-3" *ngFor="let movie of filteredMovies"><app-movie-card [movie]="movie" (book)="bookMovie($event)"></app-movie-card></div></div><ng-template #emptyState><div class="alert alert-info text-center py-5"><h4>No Movies Found</h4><p class="mb-0">Try changing your language, status or search filters.</p></div></ng-template></section>
  <div *ngIf="bookingMessage" class="alert alert-success alert-dismissible fade show mt-4" role="alert">{{bookingMessage}}<button type="button" class="btn-close" aria-label="Close" (click)="bookingMessage = ''"></button></div>
  <div class="mt-4 small muted">Showing static sample data · Show timings: <span *ngFor="let time of sampleTimings; let last = last">{{time}}{{last ? '' : ' · '}}</span></div>
</main>`})
export class MoviesComponent {
  movies: Movie[] = MOVIES.map(movie => ({...movie}));
  selectedLanguage = 'All';
  selectedStatus: 'All' | MovieStatus = 'All';
  searchTerm = '';
  bookingMessage = '';
  languages = Array.from(new Set(this.movies.map(movie => movie.language))).sort();
  statuses: MovieStatus[] = ['Now Showing','Coming Soon','Housefull'];
  sampleTimings = ['10:00 AM','1:30 PM','6:30 PM'];
  get filteredMovies(): Movie[] {
    const term = this.searchTerm.trim().toLowerCase();
    return this.movies.filter(movie => (this.selectedLanguage === 'All' || movie.language === this.selectedLanguage) && (this.selectedStatus === 'All' || movie.status === this.selectedStatus) && (!term || movie.name.toLowerCase().includes(term) || movie.genre.toLowerCase().includes(term)));
  }
  bookMovie(movie: Movie): void {
    if (movie.availableSeats <= 0 || movie.status !== 'Now Showing') return;
    movie.availableSeats -= 1;
    if (movie.availableSeats === 0) movie.status = 'Housefull';
    this.bookingMessage = `Booking confirmed for ${movie.name}. ${movie.availableSeats} seat(s) remaining.`;
  }
}
