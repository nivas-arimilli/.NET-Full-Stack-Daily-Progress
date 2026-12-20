import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Show } from '../models/show.model';
import { RatingStatusPipe } from '../pipes/rating-status.pipe';
import { RuntimeFormatPipe } from '../pipes/runtime-format.pipe';
import { GenreFormatPipe } from '../pipes/genre-format.pipe';
import { ShowStatusPipe } from '../pipes/show-status.pipe';
import { ShortDescriptionPipe } from '../pipes/short-description.pipe';

@Component({
  selector: 'app-show-card', standalone: true,
  imports: [RouterLink, RatingStatusPipe, RuntimeFormatPipe, GenreFormatPipe, ShowStatusPipe, ShortDescriptionPipe],
  template: `<article class="card show-card">
    @if (show.image?.medium || show.image?.original) {
      <img class="poster" [src]="show.image?.medium || show.image?.original" [alt]="show.name + ' poster'" loading="lazy">
    } @else { <div class="poster-placeholder">▶</div> }
    <div class="card-body d-flex flex-column">
      <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
        <h5 class="card-title mb-0">{{ show.name }}</h5>
        <span class="badge rounded-pill" [class]="show.status === 'Running' ? 'bg-success' : show.status === 'Ended' ? 'bg-secondary' : 'bg-warning text-dark'">{{ show.status | showStatus }}</span>
      </div>
      <div class="small muted mb-2">{{ show.language || 'Language N/A' }} · {{ show.genres | genreFormat }}</div>
      <p class="card-text small flex-grow-1">{{ show.summary | shortDescription:105 }}</p>
      <div class="d-flex justify-content-between small mb-3">
        <span><strong>★ {{ show.rating?.average ?? 'N/A' }}</strong> <span class="muted">· {{ show.rating?.average | ratingStatus }}</span></span>
        <span class="muted">{{ (show.averageRuntime || show.runtime) | runtimeFormat }}</span>
      </div>
      <a class="btn btn-primary w-100" [routerLink]="['/shows', show.id]">View Details <span aria-hidden="true">→</span></a>
    </div></article>`
})
export class ShowCardComponent { @Input({ required: true }) show!: Show; }