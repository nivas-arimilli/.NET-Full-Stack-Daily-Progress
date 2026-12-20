import { Injectable } from '@angular/core';
import { AuthUser, UserRole } from '../models';
@Injectable({providedIn:'root'})
export class AuthService {
 private readonly storageKey = 'employee-management-user';
 login(email: string, password: string): AuthUser | null {
  const accounts: Array<{email:string;password:string;role:UserRole;name:string;employeeId?:number}> = [
   {email:'admin@gmail.com',password:'Admin@123',role:'ADMIN' as UserRole,name:'Administrator'},
   {email:'employee@gmail.com',password:'Employee@123',role:'EMPLOYEE' as UserRole,name:'Aarav Sharma',employeeId:101}
  ];
  const account = accounts.find(item => item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password);
  if (!account) return null;
  const user: AuthUser = {email:account.email,role:account.role,name:account.name,employeeId:account.employeeId};
  localStorage.setItem(this.storageKey, JSON.stringify(user));
  return user;
 }
 getUser(): AuthUser | null {
  const value = localStorage.getItem(this.storageKey);
  if (!value) return null;
  try { return JSON.parse(value) as AuthUser; } catch { localStorage.removeItem(this.storageKey); return null; }
 }
 isLoggedIn(): boolean { return this.getUser() !== null; }
 hasRole(role: UserRole): boolean { return this.getUser()?.role === role; }
 logout(): void { localStorage.removeItem(this.storageKey); }
}
