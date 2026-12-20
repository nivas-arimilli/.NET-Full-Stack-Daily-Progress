import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { AppointmentsComponent } from './pages/appointments.component';
export const routes: Routes=[
 {path:'',redirectTo:'home',pathMatch:'full'},
 {path:'home',component:HomeComponent,title:'Home | CarePoint Hospital'},
 {path:'appointments',component:AppointmentsComponent,title:'Appointments | CarePoint Hospital'},
 {path:'**',redirectTo:'home'}
];