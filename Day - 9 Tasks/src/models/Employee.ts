import { LogClass } from "../decorators/LogClass";
import { LogMethod } from "../decorators/LogMethod";
import { Required } from "../decorators/Required";

export type EmploymentStatus = "Active" | "On Leave" | "Resigned";

export interface EmployeeDetails {
  employeeId: number;
  name: string;
  email: string;
  salary: number;
  departmentId?: number;
}

@LogClass
export class Employee {
  @Required
  public employeeId!: number;

  @Required
  public name!: string;

  @Required
  public email!: string;

  public salary: number;
  public status: EmploymentStatus;
  public skills: string[];

  constructor(
    employeeId: number,
    name: string,
    email: string,
    salary: number,
    skills: string[] = [],
    status: EmploymentStatus = "Active"
  ) {
    this.employeeId = employeeId;
    this.name = name;
    this.email = email;
    this.salary = salary;
    this.skills = skills;
    this.status = status;
  }

  @LogMethod
  public updateSalary(newSalary: number): void {
    if (!Number.isFinite(newSalary) || newSalary < 0) {
      throw new Error("Salary must be a valid non-negative number.");
    }
    this.salary = newSalary;
    console.log(`${this.name}'s salary updated to ₹${this.salary.toLocaleString("en-IN")}.`);
  }

  public getDetails(): EmployeeDetails {
    return {
      employeeId: this.employeeId,
      name: this.name,
      email: this.email,
      salary: this.salary
    };
  }

  public displayInfo(): void {
    console.log(
      `ID: ${this.employeeId} | Name: ${this.name} | Email: ${this.email} | ` +
      `Salary: ₹${this.salary.toLocaleString("en-IN")} | Status: ${this.status} | ` +
      `Skills: ${this.skills.join(", ")}`
    );
  }
}

export default Employee;
