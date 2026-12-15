import Employee from "./Employee";

export class Manager extends Employee {
  constructor(
    employeeId: number,
    name: string,
    email: string,
    salary: number,
    public teamSize: number
  ) {
    super(employeeId, name, email, salary, ["Leadership", "Planning"]);
  }

  public conductMeeting(): void {
    console.log(`${this.name} is conducting a team meeting for ${this.teamSize} employees.`);
  }
}

export default Manager;
