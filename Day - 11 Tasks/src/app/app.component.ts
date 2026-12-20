import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
@Component({selector:'app-root',standalone:true,imports:[HeaderComponent,FooterComponent,RouterOutlet],template:`<app-header></app-header><main class="page-content"><router-outlet></router-outlet></main><app-footer></app-footer>`,styleUrl:'./app.component.css'})
export class AppComponent {}