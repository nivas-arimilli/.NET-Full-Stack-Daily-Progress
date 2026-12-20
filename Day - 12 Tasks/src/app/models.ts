export type UserRole = 'ADMIN' | 'EMPLOYEE';
export interface AuthUser { email: string; role: UserRole; name: string; employeeId?: number; }
export interface Employee { id: number; name: string; email: string; department: string; designation: string; }
export interface Task { id: number; title: string; status: 'Pending' | 'In Progress' | 'Completed'; }
