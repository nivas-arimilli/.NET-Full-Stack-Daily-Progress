import { Component,Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Student } from '../../models/student';
@Component({selector:'app-student-card',standalone:true,imports:[RouterLink],template:`<article class="card"><img [src]="student.image" [alt]="student.name + ' profile photo'"><div class="content"><span class="dept">{{student.department}}</span><h3>{{student.name}}</h3><p><b>Roll Number:</b> {{student.rollNumber}}</p><p><b>Department:</b> {{student.department}}</p><a class="button" [routerLink]="['/students',student.id]">View Details →</a></div></article>`,styleUrl:'./student-card.component.css'})
export class StudentCardComponent { @Input({required:true}) student!:Student; }