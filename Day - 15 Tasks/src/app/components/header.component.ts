import {Component} from '@angular/core';
import {RouterLink,RouterLinkActive} from '@angular/router';
@Component({selector:'app-header',standalone:true,imports:[RouterLink,RouterLinkActive],
template:`<nav class="navbar navbar-expand-lg navbar-dark"><div class="container py-2">
<a class="navbar-brand d-flex align-items-center gap-2" routerLink="/home"><span class="fs-3">✚</span> CarePoint Hospital</a>
<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#siteNav" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button>
<div class="collapse navbar-collapse" id="siteNav"><div class="navbar-nav ms-auto gap-lg-3">
<a class="nav-link" routerLink="/home" routerLinkActive="active">Home</a><a class="nav-link" routerLink="/appointments" routerLinkActive="active">Appointments</a>
</div></div></div></nav>`})
export class HeaderComponent{}