import Employee, { EmploymentStatus } from "./models/Employee";
import Department, { DepartmentSummary } from "./models/Department";
import Manager from "./models/Manager";
import EmployeeService from "./services/EmployeeService";

console.log("\n========== EMPLOYEE MANAGEMENT APPLICATION ==========\n");

// Primitive types, arrays, object types, aliases, unions and optional properties.
const organizationName: string = "TechNova Solutions";
const establishedYear: number = 2018;
const isHiring: boolean = true;
const officeLocations: string[] = ["Hyderabad", "Bengaluru", "Chennai"];
const currentStatus: EmploymentStatus = "Active";

type EmployeeContact = {
  email: string;
  phone?: string; // Optional property.
};

const contact: EmployeeContact = {
  email: "hr@technova.example"
};

// Function parameter and return types.
function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

console.log(`Organization: ${organizationName}`);
console.log(`Established: ${establishedYear} | Hiring: ${isHiring}`);
console.log(`Offices: ${officeLocations.join(", ")}`);
console.log(`HR contact: ${contact.email} | Status: ${currentStatus}`);

const service = new EmployeeService();

// Department management.
console.log("\n--- Departments ---");
const engineering = new Department(10, "Engineering", "Hyderabad");
const humanResources = new Department(20, "Human Resources", "Bengaluru");
service.addDepartment(engineering);
service.addDepartment(humanResources);
service.listDepartments().forEach((department) => department.displayDepartment());

// Employee creation and management.
console.log("\n--- Employees ---");
const employee1 = new Employee(
  101, "Aarav Sharma", "aarav@technova.example", 65000,
  ["TypeScript", "Node.js"], "Active"
);
const employee2 = new Employee(
  102, "Diya Reddy", "diya@technova.example", 72000,
  ["SQL", "Testing"], "On Leave"
);
const manager = new Manager(
  103, "Kiran Kumar", "kiran@technova.example", 95000, 8
);

service.addEmployee(employee1);
service.addEmployee(employee2);
service.addEmployee(manager);
manager.conductMeeting();

console.log("\n--- Employee Directory ---");
service.listEmployees().forEach((employee) => employee.displayInfo());

// Method decorator is demonstrated by addEmployee; updateSalary is decorated on Employee.
console.log("\n--- Salary Update ---");
service.updateEmployeeSalary(101, 70000);

// Union type search accepts either employee ID (number) or name text (string).
console.log("\n--- Search ---");
const foundById = service.findEmployee(102);
const foundByName = service.findEmployee("Kiran");
console.log(`Search by ID: ${foundById?.name ?? "Not found"}`);
console.log(`Search by name: ${foundByName?.name ?? "Not found"}`);

// Demonstrate property decorator validation.
console.log("\n--- Required Property Validation ---");
try {
  const invalidEmployee = new Employee(104, "   ", "invalid@technova.example", 30000);
  console.log(invalidEmployee);
} catch (error) {
  console.log(`Validation message: ${(error as Error).message}`);
}

// Object type and optional-property example.
const departmentSummary: DepartmentSummary = {
  departmentId: 10,
  departmentName: "Engineering",
  employeeCount: service.listEmployees().filter((employee) => employee.employeeId !== 103).length
};
console.log("\nDepartment summary:", departmentSummary);

console.log(`\nTotal employees: ${service.listEmployees().length}`);
console.log(`Total monthly payroll: ${formatCurrency(service.getTotalPayroll())}`);
console.log("\n========== APPLICATION COMPLETED ==========");
