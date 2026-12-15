// SINGLE INHERITANCE
// One child class (Student) inherits from one parent class (Person).

class Person {
  constructor(public name: string, public age: number) {}

  displayPerson(): void {
    console.log(`Person: ${this.name}, Age: ${this.age}`);
  }
}

class Student extends Person {
  constructor(name: string, age: number, public rollNo: number, public course: string) {
    super(name, age);
  }

  attendClass(): void {
    console.log(`${this.name} (${this.rollNo}) is attending ${this.course} class.`);
  }
}

const student = new Student("Nivas", 21, 101, "TypeScript");
student.displayPerson();
student.attendClass();
