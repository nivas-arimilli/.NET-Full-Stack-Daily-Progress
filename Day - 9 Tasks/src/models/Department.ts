export interface DepartmentSummary {
  departmentId: number;
  departmentName: string;
  employeeCount: number;
}

export class Department {
  constructor(
    public departmentId: number,
    public departmentName: string,
    public location?: string
  ) {}

  public displayDepartment(): void {
    console.log(
      `Department: ${this.departmentName} (ID: ${this.departmentId})` +
      (this.location ? ` | Location: ${this.location}` : "")
    );
  }
}

export default Department;
