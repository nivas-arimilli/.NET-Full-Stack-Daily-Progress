import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { ShowsComponent } from './pages/shows.component';
import { ShowDetailsComponent } from './pages/show-details.component';
import { EpisodesComponent } from './pages/episodes.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent, title: 'Home | TV Series Explorer' },
  { path: 'shows', component: ShowsComponent, title: 'Explore Shows | TV Series Explorer' },
  { path: 'shows/:id', component: ShowDetailsComponent, title: 'Show Details | TV Series Explorer' },
  { path: 'shows/:id/episodes', component: EpisodesComponent, title: 'Episodes | TV Series Explorer' },
  { path: '**', redirectTo: 'home' }
];