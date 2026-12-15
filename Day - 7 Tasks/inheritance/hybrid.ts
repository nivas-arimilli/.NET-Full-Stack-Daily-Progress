// HYBRID INHERITANCE — UNIVERSITY MANAGEMENT SYSTEM
// Combines hierarchical and multiple inheritance.
// ResearchStudent extends Student and implements Researcher.

class Person {
  constructor(public name: string, public age: number) {}

  displayDetails(): void {
    console.log(`Name: ${this.name}, Age: ${this.age}`);
  }
}

class Student extends Person {
  constructor(name: string, age: number, public rollNo: number) {
    super(name, age);
  }

  attendClass(): void {
    console.log(`${this.name} (Roll No. ${this.rollNo}) is attending class.`);
  }
}

class Teacher extends Person {
  constructor(name: string, age: number, public subject: string) {
    super(name, age);
  }

  teach(): void {
    console.log(`${this.name} is teaching ${this.subject}.`);
  }
}

interface Researcher {
  conductResearch(): void;
}

class ResearchStudent extends Student implements Researcher {
  constructor(name: string, age: number, rollNo: number, public researchTopic: string) {
    super(name, age, rollNo);
  }

  conductResearch(): void {
    console.log(`${this.name} is conducting research on "${this.researchTopic}".`);
  }

  submitThesis(): void {
    console.log(`${this.name} submitted the thesis: "${this.researchTopic}".`);
  }
}

console.log("UNIVERSITY MANAGEMENT SYSTEM");
const student = new Student("Ananya", 20, 2201);
student.displayDetails();
student.attendClass();

const teacher = new Teacher("Dr. Rao", 42, "Computer Science");
teacher.displayDetails();
teacher.teach();

const researcher = new ResearchStudent("Nivas", 22, 2202, "Artificial Intelligence");
researcher.displayDetails();
researcher.attendClass();
researcher.conductResearch();
researcher.submitThesis();

// HYBRID INHERITANCE — E-COMMERCE APPLICATION
// Customer and Seller inherit from User.
// PremiumCustomer extends Customer and implements Payable.

class User {
  constructor(public userId: number, public name: string) {}

  login(): void {
    console.log(`${this.name} logged in.`);
  }

  logout(): void {
    console.log(`${this.name} logged out.`);
  }
}

class Customer extends User {
  placeOrder(): void {
    console.log(`${this.name} placed an order.`);
  }

  viewOrders(): void {
    console.log(`${this.name} is viewing order history.`);
  }
}

class Seller extends User {
  addProduct(): void {
    console.log(`${this.name} added a product.`);
  }

  manageProducts(): void {
    console.log(`${this.name} is managing products.`);
  }
}

class PremiumCustomer extends Customer {
  constructor(userId: number, name: string, public discount: number, public membership: string) {
    super(userId, name);
  }

  applyDiscount(amount: number): number {
    const discountedAmount = amount - amount * this.discount / 100;
    console.log(`${this.discount}% discount applied. Payable amount: ₹${discountedAmount.toFixed(2)}`);
    return discountedAmount;
  }

  buyProduct(): void {
    console.log(`${this.name} bought a product with ${this.membership} membership.`);
  }
}

interface Payable {
  makePayment(amount: number): void;
}

class PremiumBuyer extends PremiumCustomer implements Payable {
  makePayment(amount: number): void {
    console.log(`${this.name} paid ₹${amount.toFixed(2)} successfully.`);
  }
}

console.log("\nE-COMMERCE APPLICATION");
const customer = new Customer(1, "Ravi");
customer.login();
customer.placeOrder();
customer.viewOrders();
customer.logout();

const seller = new Seller(2, "Meera");
seller.login();
seller.addProduct();
seller.manageProducts();

const premiumBuyer = new PremiumBuyer(3, "Nivas", 10, "Gold");
premiumBuyer.login();
premiumBuyer.buyProduct();
premiumBuyer.placeOrder();
const payableAmount = premiumBuyer.applyDiscount(2500);
premiumBuyer.makePayment(payableAmount);
premiumBuyer.logout();
