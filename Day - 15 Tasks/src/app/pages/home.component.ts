import {Component} from '@angular/core';
import {RouterLink} from '@angular/router';
@Component({standalone:true,imports:[RouterLink],template:`<main class="container page-shell py-5">
<section class="hero p-4 p-md-5 my-3"><div class="row align-items-center g-4"><div class="col-lg-7"><span class="badge bg-light text-success mb-3">YOUR HEALTH, OUR PRIORITY</span>
<h1 class="display-4 fw-bold mb-3">Compassionate care.<br>Better every day.</h1><p class="fs-5 mb-4">Welcome to CarePoint Hospital, where experienced doctors and thoughtful care come together. Book your appointment with confidence.</p>
<a routerLink="/appointments" class="btn btn-light btn-lg text-success fw-semibold">Book Appointment →</a></div>
<div class="col-lg-5"><img class="img-fluid rounded-4 shadow" [src]="hospitalImage" alt="Modern hospital care team"></div></div></section>
<div class="row g-3 mt-4"><div class="col-md-4"><div class="surface p-4 h-100"><div class="fs-2">✚</div><h5>Expert Specialists</h5><p class="muted mb-0">Consult experienced doctors across multiple departments.</p></div></div>
<div class="col-md-4"><div class="surface p-4 h-100"><div class="fs-2">♡</div><h5>Patient First</h5><p class="muted mb-0">Care plans shaped around each patient's needs.</p></div></div>
<div class="col-md-4"><div class="surface p-4 h-100"><div class="fs-2">◷</div><h5>Easy Booking</h5><p class="muted mb-0">Choose a department, doctor and convenient time slot.</p></div></div></div>
</main>`})
export class HomeComponent{hospitalImage='https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1000&q=85'}