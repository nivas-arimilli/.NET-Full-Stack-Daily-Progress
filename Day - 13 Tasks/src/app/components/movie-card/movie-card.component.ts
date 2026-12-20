import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe, DecimalPipe, LowerCasePipe, PercentPipe, SlicePipe, TitleCasePipe, UpperCasePipe, JsonPipe } from '@angular/common';
import { Movie } from '../../models/movie';
import { MovieHighlightDirective } from '../../directives/movie-highlight.directive';
import { TrendingMovieDirective } from '../../directives/trending-movie.directive';
import { DiscountLabelPipe } from '../../pipes/discount-label.pipe';

@Component({selector:'app-movie-card',standalone:true,imports:[CommonModule,CurrencyPipe,DatePipe,DecimalPipe,LowerCasePipe,PercentPipe,SlicePipe,TitleCasePipe,UpperCasePipe,JsonPipe,MovieHighlightDirective,TrendingMovieDirective,DiscountLabelPipe],template:`
<div class="card movie-card" appMovieHighlight [appTrendingMovie]="movie.rating">
  <div class="poster-wrap position-relative"><img [src]="movie.poster" [alt]="movie.name + ' poster'" loading="lazy"><span class="badge position-absolute top-0 end-0 m-3" [ngClass]="statusClass">{{movie.status}}</span><span class="badge bg-dark position-absolute bottom-0 start-0 m-3">{{movie.discount | percent:'1.0-0'}} OFF</span></div>
  <div class="card-body d-flex flex-column">
    <div class="d-flex justify-content-between align-items-start gap-2"><h5 class="card-title mb-1">{{movie.name | uppercase}}</h5><span class="rating" [ngStyle]="{'color': ratingColor}">★ {{movie.rating | number:'1.1-1'}}</span></div>
    <div class="muted movie-meta mb-2">{{movie.language | lowercase}} · {{movie.genre | titlecase}}</div>
    <p class="card-text small muted mb-2">{{movie.description | slice:0:100}}{{movie.description.length > 100 ? '…' : ''}}</p>
    <div class="movie-meta d-flex flex-wrap gap-2 mb-2"><span><i class="bi bi-calendar"></i> {{movie.releaseDate | date:'dd-MM-yyyy'}}</span><span>· {{movie.duration}} min</span></div>
    <div class="d-flex align-items-center justify-content-between mb-2"><div><span class="fw-bold" [ngStyle]="{'color': movie.discount > 0 ? '#16834a' : '#172033'}">{{discountedPrice | currency:'INR':'symbol':'1.0-0'}}</span><small class="text-decoration-line-through text-secondary ms-2">{{movie.ticketPrice | currency:'INR':'symbol':'1.0-0'}}</small><small class="d-block text-success">{{movie.discount | discountLabel}}</small></div><span class="badge bg-light text-dark">{{movie.availableSeats}} seats</span></div>
    <div class="progress mb-3" role="progressbar" [attr.aria-valuenow]="movie.availableSeats" aria-valuemin="0" [attr.aria-valuemax]="movie.totalSeats"><div class="progress-bar" [style.width.%]="seatPercent" [ngClass]="movie.availableSeats <= 15 ? 'bg-warning' : 'bg-success'"></div></div>
    <div [ngSwitch]="movie.status" class="status-text mb-2"><span *ngSwitchCase="'Now Showing'" class="text-success">Book Your Tickets</span><span *ngSwitchCase="'Coming Soon'" class="text-warning-emphasis">Releasing Soon</span><span *ngSwitchCase="'Housefull'" class="text-danger">Tickets Unavailable</span></div>
    <div class="mt-auto"><button *ngIf="movie.status === 'Now Showing' && movie.availableSeats > 0" class="btn btn-book w-100" (click)="book.emit(movie)">Book Now</button><div *ngIf="movie.status === 'Now Showing' && movie.availableSeats === 0 || movie.status === 'Housefull'" class="alert alert-danger py-2 mb-0 small">Sold Out</div><div *ngIf="movie.status === 'Coming Soon'" class="alert alert-warning py-2 mb-0 small">Advance Booking Not Started</div></div>
    <details class="mt-3"><summary class="small muted">Debug selected movie (JSON pipe)</summary><pre class="debug-panel mt-2 mb-0">{{{id:movie.id,name:movie.name,rating:movie.rating,status:movie.status} | json}}</pre></details>
  </div>
</div>`})
export class MovieCardComponent {
  @Input({required:true}) movie!: Movie;
  @Output() book = new EventEmitter<Movie>();
  get statusClass(): string { return this.movie.status === 'Now Showing' ? 'bg-success' : this.movie.status === 'Coming Soon' ? 'bg-warning text-dark' : 'bg-danger'; }
  get ratingColor(): string { return this.movie.rating >= 8 ? '#16834a' : this.movie.rating >= 5 ? '#e18a16' : '#d63939'; }
  get discountedPrice(): number { return this.movie.ticketPrice * (1 - this.movie.discount); }
  get seatPercent(): number { return this.movie.totalSeats ? (this.movie.availableSeats / this.movie.totalSeats) * 100 : 0; }
}
