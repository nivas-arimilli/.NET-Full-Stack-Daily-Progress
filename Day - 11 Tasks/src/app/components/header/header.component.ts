import { Component } from '@angular/core';
import { RouterLink,RouterLinkActive } from '@angular/router';
@Component({selector:'app-header',standalone:true,imports:[RouterLink,RouterLinkActive],template:`<header class="header"><a class="brand" routerLink="/home"><span class="mark">S</span> Student<span class="accent">Hub</span></a><nav><a routerLink="/home" routerLinkActive="active">Home</a><a routerLink="/about" routerLinkActive="active">About</a><a routerLink="/students" routerLinkActive="active">Students</a></nav></header>`,styleUrl:'./header.component.css'})
export class HeaderComponent {}