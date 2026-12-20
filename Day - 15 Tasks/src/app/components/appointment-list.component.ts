import {Component,EventEmitter,Input,Output} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {AppointmentCardComponent} from './appointment-card.component';
import {Appointment} from '../models/appointment.model';
import {DEPARTMENTS} from '../data/doctor-data';
@Component({selector:'app-appointment-list',standalone:true,imports:[FormsModule,AppointmentCardComponent],
template:`<section class="mt-4"><div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2 mb-3"><h3 class="section-title h4 mb-0">Appointments</h3><span class="small muted">{{filteredAppointments.length}} record(s)</span></div>
<div class="row g-2 mb-3"><div class="col-md-7"><input class="form-control" placeholder="Search patient name..." [(ngModel)]="searchTerm"></div><div class="col-md-5"><select class="form-select" [(ngModel)]="departmentFilter"><option value="">All departments</option>@for(d of departments;track d){<option [value]="d">{{d}}</option>}</select></div></div>
@if(filteredAppointments.length===0){<div class="alert alert-info text-center py-4"><strong>No Appointments Found</strong><div class="small">Book an appointment or adjust your search filters.</div></div>}
@else{<div class="row g-3">@for(a of filteredAppointments;track a.id){<div class="col-lg-6"><app-appointment-card [appointment]="a" (cancel)="cancel.emit($event)"/></div>}</div>}</section>`})
export class AppointmentListComponent{
 @Input() appointments:Appointment[]=[];@Output() cancel=new EventEmitter<number>();
 departments=DEPARTMENTS;searchTerm='';departmentFilter='';
 get filteredAppointments(){const q=this.searchTerm.trim().toLowerCase();return this.appointments.filter(a=>a.patientName.toLowerCase().includes(q)&&(!this.departmentFilter||a.department===this.departmentFilter))}
}