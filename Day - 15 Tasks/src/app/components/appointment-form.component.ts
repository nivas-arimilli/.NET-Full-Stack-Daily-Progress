import {Component,EventEmitter,Output,ViewChild,ElementRef} from '@angular/core';
import {FormsModule,NgForm} from '@angular/forms';
import {Appointment} from '../models/appointment.model';
import {DEPARTMENTS,DOCTORS} from '../data/doctor-data';

@Component({selector:'app-appointment-form',standalone:true,imports:[FormsModule],
template:`<section class="surface p-3 p-md-4">
<h3 class="section-title h4 mb-1">Book an Appointment</h3><p class="muted small mb-4">Complete the form and we'll confirm your visit.</p>
<form #appointmentForm="ngForm" (ngSubmit)="submit(appointmentForm)" novalidate>
<div class="row g-3">
<div class="col-md-6"><label class="form-label">Patient Name</label><input #patientNameInput class="form-control" name="patientName" [(ngModel)]="model.patientName" required minlength="3" #patientName="ngModel" placeholder="Enter full name">
@if(patientName.invalid && patientName.touched){<div class="text-danger small mt-1">Name is required (minimum 3 characters).</div>}
@if(model.patientName){<div class="small text-success mt-1">Preview: {{model.patientName}}</div>}</div>
<div class="col-md-6"><label class="form-label">Email</label><input class="form-control" type="email" name="email" [(ngModel)]="model.email" required email #email="ngModel" placeholder="name@example.com">
@if(email.invalid && email.touched){<div class="text-danger small mt-1">Enter a valid email address.</div>}</div>
<div class="col-md-6"><label class="form-label">Phone Number</label><input class="form-control" name="phone" [(ngModel)]="model.phone" required pattern="[0-9]{10}" maxlength="10" inputmode="numeric" #phone="ngModel" placeholder="10-digit mobile number">
@if(phone.invalid && phone.touched){<div class="text-danger small mt-1">Enter exactly 10 digits.</div>}</div>
<div class="col-md-3"><label class="form-label">Age</label><input class="form-control" type="number" name="age" [(ngModel)]="model.age" required min="1" max="120" #age="ngModel">
@if(age.invalid && age.touched){<div class="text-danger small mt-1">Age must be between 1 and 120.</div>}</div>
<div class="col-md-3"><label class="form-label d-block">Gender</label><div class="d-flex gap-3 pt-2">
@for(g of genders;track g){<label class="form-check-label"><input class="form-check-input me-1" type="radio" name="gender" [value]="g" [(ngModel)]="model.gender" required>{{g}}</label>}</div>
@if(!model.gender && appointmentForm.submitted){<div class="text-danger small mt-1">Select a gender.</div>}</div>
<div class="col-md-6"><label class="form-label">Department</label><select class="form-select" name="department" [(ngModel)]="model.department" (ngModelChange)="onDepartmentChange()" required #department="ngModel"><option value="">Select department</option>@for(d of departments;track d){<option [value]="d">{{d}}</option>}</select>
@if(department.invalid && department.touched){<div class="text-danger small mt-1">Select a department.</div>}</div>
<div class="col-md-6"><label class="form-label">Doctor Name</label><select class="form-select" name="doctorName" [(ngModel)]="model.doctorName" required #doctor="ngModel" [disabled]="!model.department"><option value="">Select doctor</option>@for(d of availableDoctors;track d){<option [value]="d">{{d}}</option>}</select>
@if(doctor.invalid && doctor.touched){<div class="text-danger small mt-1">Select a doctor.</div>}</div>
<div class="col-md-6"><label class="form-label">Appointment Date</label><input class="form-control" type="date" name="appointmentDate" [(ngModel)]="model.appointmentDate" [min]="minDate" required #date="ngModel">
@if(date.invalid && date.touched){<div class="text-danger small mt-1">Choose today or a future date.</div>}</div>
<div class="col-md-6"><label class="form-label">Appointment Time</label><select class="form-select" name="appointmentTime" [(ngModel)]="model.appointmentTime" required #time="ngModel"><option value="">Select time</option>@for(t of times;track t){<option [value]="t">{{t}}</option>}</select>
@if(time.invalid && time.touched){<div class="text-danger small mt-1">Select an appointment time.</div>}</div>
<div class="col-12"><label class="form-label">Reason for Visit</label><textarea class="form-control" rows="3" name="reason" [(ngModel)]="model.reason" required minlength="10" #reason="ngModel" placeholder="Briefly describe your concern"></textarea>
@if(reason.invalid && reason.touched){<div class="text-danger small mt-1">Please enter at least 10 characters.</div>}</div>
<div class="col-12"><div class="form-check"><input class="form-check-input" type="checkbox" id="terms" name="terms" [(ngModel)]="model.terms" required #terms="ngModel"><label class="form-check-label" for="terms">I confirm that the information provided is correct.</label></div>
@if(terms.invalid && terms.touched){<div class="text-danger small mt-1">You must accept the terms.</div>}</div>
</div>
<div class="d-flex flex-wrap gap-2 mt-4"><button class="btn btn-primary px-4" type="submit" [disabled]="appointmentForm.invalid">Confirm Appointment</button><button class="btn btn-outline-secondary" type="button" (click)="resetAppointmentForm(appointmentForm)">Reset</button></div>
</form></section>`})
export class AppointmentFormComponent{
 @Output() appointmentBooked=new EventEmitter<Omit<Appointment,'id'|'status'>>();
 @ViewChild('patientNameInput') patientNameInput?:ElementRef<HTMLInputElement>;
 departments=DEPARTMENTS; doctors=DOCTORS; genders=['Female','Male','Other'];
 times=['09:00 AM','09:30 AM','10:00 AM','10:30 AM','11:00 AM','11:30 AM','02:00 PM','02:30 PM','03:00 PM','03:30 PM','04:00 PM'];
 minDate=new Date().toISOString().slice(0,10);
 model:any=this.emptyModel();
 get availableDoctors():string[]{return this.doctors[this.model.department]||[]}
 private emptyModel(){return {patientName:'',email:'',phone:'',age:null,gender:'',department:'',doctorName:'',appointmentDate:'',appointmentTime:'',reason:'',terms:false}}
 onDepartmentChange(){this.model.doctorName=''}
 submit(form:NgForm){if(form.invalid)return;const {terms,...appointment}=this.model;this.appointmentBooked.emit({...appointment,age:Number(appointment.age)});this.resetAppointmentForm(form)}
 resetAppointmentForm(form?:NgForm){this.model=this.emptyModel();form?.resetForm(this.model)}
 focusPatientName(){this.patientNameInput?.nativeElement.focus()}
}