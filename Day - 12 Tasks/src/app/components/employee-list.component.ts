import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EMPLOYEES } from '../data/mock-data';
@Component({selector:'app-employee-list',standalone:true,imports:[CommonModule,RouterLink],template:`<section class="page-wrap"><div class="d-flex justify-content-between align-items-center mb-4"><div><p class="text-primary fw-semibold mb-1">PEOPLE</p><h1 class="fw-bold">Employee directory</h1><p class="muted">All registered employees in one place.</p></div><a class="btn btn-outline-secondary" routerLink="/admin/dashboard">Back to dashboard</a></div><div class="card panel p-4"><div class="table-responsive"><table class="table align-middle"><thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Department</th><th>Designation</th></tr></thead><tbody><tr *ngFor="let e of employees"><td>#{{e.id}}</td><td class="fw-semibold">{{e.name}}</td><td>{{e.email}}</td><td>{{e.department}}</td><td>{{e.designation}}</td></tr></tbody></table></div></div></section>`})
export class EmployeeListComponent {employees=EMPLOYEES;}
