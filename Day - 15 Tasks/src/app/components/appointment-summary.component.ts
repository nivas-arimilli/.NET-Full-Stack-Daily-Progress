import {Component,Input} from '@angular/core';
import {Appointment} from '../models/appointment.model';
@Component({selector:'app-appointment-summary',standalone:true,
template:`<section class="row g-3 mb-4"><div class="col-12"><h3 class="section-title h4 mb-0">Appointment Overview</h3></div>
<div class="col-4"><div class="surface p-3 h-100"><div class="small muted">Total</div><div class="display-6 fw-bold">{{appointments.length}}</div></div></div>
<div class="col-4"><div class="surface p-3 h-100"><div class="small muted">Confirmed</div><div class="display-6 fw-bold text-success">{{confirmed}}</div></div></div>
<div class="col-4"><div class="surface p-3 h-100"><div class="small muted">Cancelled</div><div class="display-6 fw-bold text-danger">{{cancelled}}</div></div></div></section>`})
export class AppointmentSummaryComponent{@Input() appointments:Appointment[]=[];get confirmed(){return this.appointments.filter(a=>a.status==='Confirmed').length}get cancelled(){return this.appointments.filter(a=>a.status==='Cancelled').length}}