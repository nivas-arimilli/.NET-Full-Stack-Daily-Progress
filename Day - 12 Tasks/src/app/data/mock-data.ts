import { Employee, Task } from '../models';
export const EMPLOYEES: Employee[] = [
 {id:101,name:'Aarav Sharma',email:'aarav@company.com',department:'Engineering',designation:'Frontend Developer'},
 {id:102,name:'Diya Reddy',email:'diya@company.com',department:'Human Resources',designation:'HR Executive'},
 {id:103,name:'Kabir Patel',email:'kabir@company.com',department:'Engineering',designation:'Backend Developer'},
 {id:104,name:'Ananya Rao',email:'ananya@company.com',department:'Finance',designation:'Accountant'},
 {id:105,name:'Ishaan Kumar',email:'ishaan@company.com',department:'Marketing',designation:'Marketing Associate'}
];
export const EMPLOYEE_TASKS: Task[] = [
 {id:1,title:'Complete onboarding documentation',status:'Completed'},
 {id:2,title:'Review the sprint backlog',status:'In Progress'},
 {id:3,title:'Submit weekly progress report',status:'Pending'}
];
