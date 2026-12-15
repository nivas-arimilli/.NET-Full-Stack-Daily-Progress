import Employee, { EmployeeDetails } from "../models/Employee";
import { Department } from "../models/Department";
import { LogMethod } from "../decorators/LogMethod";

export type EmployeeSearch = number | string;

export class EmployeeService {
  private employees: Employee[] = [];
  private departments: Department[] = [];

  @LogMethod
  public addEmployee(employee: Employee): void {
    if (this.employees.some((item) => item.employeeId === employee.employeeId)) {
      console.log(`Employee ID ${employee.employeeId} already exists.`);
      return;
    }
    this.employees.push(employee);
    console.log(`Added employee: ${employee.name}`);
  }

  public updateEmployeeSalary(employeeId: number, newSalary: number): void {
    const employee = this.employees.find((item) => item.employeeId === employeeId);
    if (!employee) {
      console.log(`Employee ${employeeId} not found.`);
      return;
    }
    employee.updateSalary(newSalary);
  }

  public addDepartment(department: Department): void {
    this.departments.push(department);
    console.log(`Added department: ${department.departmentName}`);
  }

  public findEmployee(search: EmployeeSearch): Employee | undefined {
    return this.employees.find((employee) =>
      typeof search === "number"
        ? employee.employeeId === search
        : employee.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  public listEmployees(): Employee[] {
    return [...this.employees];
  }

  public listDepartments(): Department[] {
    return [...this.departments];
  }

  public getEmployeeDetails(): EmployeeDetails[] {
    return this.employees.map((employee) => employee.getDetails());
  }

  public getTotalPayroll(): number {
    return this.employees.reduce((total, employee) => total + employee.salary, 0);
  }
}

export default EmployeeService;
