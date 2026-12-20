import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({selector:'app-unauthorized',standalone:true,imports:[RouterLink],template:`<section class="page-wrap text-center"><div class="card panel p-5 mx-auto" style="max-width:560px"><div class="display-3">🔒</div><h1 class="fw-bold mt-3">Access denied</h1><p class="muted">You don't have the required role to view this page.</p><a class="btn btn-primary mx-auto" style="width:max-content" routerLink="/login">Go to login</a></div></section>`})
export class UnauthorizedComponent {}
