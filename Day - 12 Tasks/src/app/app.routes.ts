import { Routes } from '@angular/router';
import { authGuard, roleGuard } from './guards/auth.guard';
import { LoginComponent } from './components/login.component';
import { AdminDashboardComponent } from './components/admin-dashboard.component';
import { EmployeeDashboardComponent } from './components/employee-dashboard.component';
import { EmployeeListComponent } from './components/employee-list.component';
import { UnauthorizedComponent } from './components/unauthorized.component';
export const routes: Routes = [
 {path:'login',component:LoginComponent},
 {path:'admin/dashboard',component:AdminDashboardComponent,canActivate:[authGuard,roleGuard('ADMIN')]},
 {path:'admin/employees',component:EmployeeListComponent,canActivate:[authGuard,roleGuard('ADMIN')]},
 {path:'employee/dashboard',component:EmployeeDashboardComponent,canActivate:[authGuard,roleGuard('EMPLOYEE')]},
 {path:'unauthorized',component:UnauthorizedComponent},
 {path:'',pathMatch:'full',redirectTo:'login'},
 {path:'**',redirectTo:'login'}
];
