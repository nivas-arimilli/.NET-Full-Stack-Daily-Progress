import {Component,EventEmitter,Input,Output} from '@angular/core';
import {NgClass} from '@angular/common';
import {Appointment} from '../models/appointment.model';
@Component({selector:'app-appointment-card',standalone:true,imports:[NgClass],
template:`<article class="card appointment-card h-100"><div class="card-body">
<div class="d-flex justify-content-between align-items-start gap-2 mb-3"><div><span class="small muted">Appointment #{{appointment.id}}</span><h5 class="mb-0 mt-1">{{appointment.patientName}}</h5></div>
<span class="badge" [ngClass]="appointment.status==='Confirmed'?'bg-success':'bg-danger'">{{appointment.status}}</span></div>
<div class="row g-2 small"><div class="col-6"><span class="muted">Age / Gender</span><div class="fw-semibold">{{appointment.age}} / {{appointment.gender}}</div></div>
<div class="col-6"><span class="muted">Department</span><div class="fw-semibold">{{appointment.department}}</div></div>
<div class="col-12"><span class="muted">Doctor</span><div class="fw-semibold">{{appointment.doctorName}}</div></div>
<div class="col-6"><span class="muted">Date</span><div class="fw-semibold">{{appointment.appointmentDate}}</div></div>
<div class="col-6"><span class="muted">Time</span><div class="fw-semibold">{{appointment.appointmentTime}}</div></div>
<div class="col-12"><span class="muted">Reason</span><div>{{appointment.reason}}</div></div></div>
<button class="btn btn-outline-danger btn-sm mt-3" [disabled]="appointment.status==='Cancelled'" (click)="cancel.emit(appointment.id)">Cancel Appointment</button>
</div></article>`})
export class AppointmentCardComponent{@Input({required:true}) appointment!:Appointment;@Output() cancel=new EventEmitter<number>()}