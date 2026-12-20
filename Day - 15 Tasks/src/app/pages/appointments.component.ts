import {Component,ViewChild} from '@angular/core';
import {Appointment,AppointmentStatus} from '../models/appointment.model';
import {AppointmentFormComponent} from '../components/appointment-form.component';
import {AppointmentListComponent} from '../components/appointment-list.component';
import {AppointmentSummaryComponent} from '../components/appointment-summary.component';

@Component({standalone:true,imports:[AppointmentFormComponent,AppointmentListComponent,AppointmentSummaryComponent],
template:`<main class="container page-shell py-5"><div class="mb-4"><span class="small text-uppercase fw-bold text-success">CarePoint Hospital</span><h1 class="section-title display-6 mb-1">Manage Appointments</h1><p class="muted mb-0">Book, review and manage patient appointments.</p></div>
<app-appointment-summary [appointments]="appointments"/>
<div class="row g-3 mb-4"><div class="col-md-6"><button class="btn btn-outline-primary w-100" (click)="clearChildForm()">Clear Appointment Form</button></div><div class="col-md-6"><button class="btn btn-outline-secondary w-100" (click)="focusPatientField()">Focus Patient Name</button></div></div>
<app-appointment-form #bookingForm (appointmentBooked)="addAppointment($event)"/>
@if(notification){<div class="alert alert-success alert-dismissible mt-3" role="alert">{{notification}}<button type="button" class="btn-close" aria-label="Close" (click)="notification=''"></button></div>}
<app-appointment-list [appointments]="appointments" (cancel)="cancelAppointment($event)"/>
</main>`})
export class AppointmentsComponent{
 @ViewChild('bookingForm') bookingForm?:AppointmentFormComponent;
 appointments:Appointment[]=[
 {id:1001,patientName:'Aarav Sharma',email:'aarav@example.com',phone:'9876543210',age:32,gender:'Male',department:'Cardiology',doctorName:'Dr. Vikram Reddy',appointmentDate:'2026-12-22',appointmentTime:'10:00 AM',reason:'Routine heart health checkup',status:'Confirmed'},
 {id:1002,patientName:'Diya Reddy',email:'diya@example.com',phone:'9876543211',age:27,gender:'Female',department:'Dermatology',doctorName:'Dr. Neha Kapoor',appointmentDate:'2026-12-23',appointmentTime:'11:30 AM',reason:'Skin allergy consultation',status:'Confirmed'},
 {id:1003,patientName:'Kabir Nair',email:'kabir@example.com',phone:'9876543212',age:45,gender:'Male',department:'Orthopedics',doctorName:'Dr. Sandeep Rao',appointmentDate:'2026-12-20',appointmentTime:'02:00 PM',reason:'Knee pain follow-up visit',status:'Cancelled'}
 ];
 notification='';private nextId=1004;
 addAppointment(data:Omit<Appointment,'id'|'status'>){this.appointments=[{...data,id:this.nextId++,status:'Confirmed'},...this.appointments];this.notification='Appointment booked successfully.'}
 cancelAppointment(id:number){this.appointments=this.appointments.map(a=>a.id===id?{...a,status:'Cancelled' as AppointmentStatus}:a);this.notification=`Appointment #${id} cancelled.`}
 clearChildForm(){this.bookingForm?.resetAppointmentForm();this.notification='Appointment form cleared.'}
 focusPatientField(){this.bookingForm?.focusPatientName()}
}