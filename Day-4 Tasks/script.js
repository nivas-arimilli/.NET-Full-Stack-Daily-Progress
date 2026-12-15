// ============================================================
// STUDENT INFORMATION MANAGEMENT APPLICATION
// JavaScript Fundamentals Practical
// ============================================================

// ------------------------------------------------------------
// 1. JAVASCRIPT INTRODUCTION & TOKENS
// ------------------------------------------------------------

// Identifier: studentName | Keyword: const | Literal: "Nivas"
const studentName = "Nivas";

// Keywords include: const, let, var, function, if, return.
// Operators include: =, +, -, *, /, ===, >, &&.
// Separators include: ( ) { } [ ] , ; .
const subject = "JavaScript";
const marks = 92;
const bonusMarks = 5;
const totalMarks = marks + bonusMarks; // + is an arithmetic operator

console.log("========== 1. JAVASCRIPT TOKENS ==========");
console.log("Identifier / literal:", studentName);
console.log("Subject:", subject);
console.log("Total marks:", totalMarks);
console.log("Pass condition:", totalMarks >= 40); // >= is a comparison operator
// This is a single-line comment.
/*
  This is a multi-line comment.
  Comments explain code and are ignored by JavaScript.
*/

// ------------------------------------------------------------
// 2. VARIABLES: var, let and const
// ------------------------------------------------------------

console.log("\\n========== 2. VARIABLES ==========");

// var: function-scoped; can be reassigned and redeclared.
var studentAge = 21;
studentAge = 22; // reassignment is allowed
var studentAge = 23; // redeclaration is allowed
console.log("var after reassignment and redeclaration:", studentAge);

// let: block-scoped; can be reassigned but not redeclared
// in the same scope.
let studentCity = "Hyderabad";
studentCity = "Sadasivpet"; // reassignment is allowed
console.log("let after reassignment:", studentCity);

// const: block-scoped; cannot be reassigned or redeclared.
// A const object/array can still have its contents changed.
const studentCourse = "B.Tech AI & DS";
console.log("const value:", studentCourse);

// Redeclaration examples are shown safely in comments:
// var score = 80; var score = 90; // Allowed
// let score = 80; let score = 90; // SyntaxError in the same scope
// const score = 80; const score = 90; // SyntaxError in the same scope
// studentCourse = "B.Tech CSE"; // TypeError: const cannot be reassigned

// ------------------------------------------------------------
// 3. HOISTING
// ------------------------------------------------------------

console.log("\\n========== 3. HOISTING ==========");

// var declaration is hoisted and initialized with undefined.
console.log("var before declaration:", hoistedStudent);
var hoistedStudent = "Rahul";
console.log("var after assignment:", hoistedStudent);

// let is hoisted but remains in the Temporal Dead Zone (TDZ)
// until its declaration is evaluated. Accessing it before that
// point throws a ReferenceError.
// The error is caught so the rest of the practical can run.
try {
  console.log(hoistedLetStudent);
} catch (error) {
  console.log("let before declaration:", error.name, "- cannot access before initialization");
}
let hoistedLetStudent = "Priya";
console.log("let after declaration:", hoistedLetStudent);

// const behaves like let for hoisting and the TDZ.
try {
  console.log(hoistedConstStudent);
} catch (error) {
  console.log("const before declaration:", error.name, "- cannot access before initialization");
}
const hoistedConstStudent = "Arjun";
console.log("const after declaration:", hoistedConstStudent);

// ------------------------------------------------------------
// 4. JAVASCRIPT DATA TYPES
// ------------------------------------------------------------

console.log("\\n========== 4. DATA TYPES ==========");

const dataTypes = {
  numberValue: 95.5,                         // Number
  stringValue: "Student Management",         // String
  booleanValue: true,                        // Boolean
  undefinedValue: undefined,                 // Undefined
  nullValue: null,                           // Null (typeof reports "object")
  bigIntValue: 12345678901234567890n,         // BigInt
  symbolValue: Symbol("studentId"),           // Symbol
  objectValue: { id: 101, name: "Nivas" }     // Object
};

Object.entries(dataTypes).forEach(([key, value]) => {
  console.log(key, "=", value, "| typeof:", typeof value);
});

// Note: typeof null is "object" due to a historical JavaScript behavior.

// ------------------------------------------------------------
// 5. ARRAYS: BUILT-IN METHODS
// ------------------------------------------------------------

console.log("\\n========== 5. ARRAY METHODS ==========");

const originalStudents = [
  "Aarav", "Bhavya", "Charan", "Divya", "Eswar",
  "Farah", "Gokul", "Harini", "Ishaan", "Jyothi"
];

console.log("Original student array:", originalStudents);

// 1. push(): adds an item to the end of the array.
let students = [...originalStudents];
console.log("\\n1. push() - before:", [...students]);
students.push("Kiran");
console.log("push() - after:", [...students]);

// 2. pop(): removes the last item.
students = [...originalStudents];
console.log("\\n2. pop() - before:", [...students]);
const poppedStudent = students.pop();
console.log("Removed:", poppedStudent, "| after:", [...students]);

// 3. shift(): removes the first item.
students = [...originalStudents];
console.log("\\n3. shift() - before:", [...students]);
const shiftedStudent = students.shift();
console.log("Removed:", shiftedStudent, "| after:", [...students]);

// 4. unshift(): adds an item to the beginning.
students = [...originalStudents];
console.log("\\n4. unshift() - before:", [...students]);
students.unshift("Aditi");
console.log("unshift() - after:", [...students]);

// 5. slice(): returns a selected portion without changing original.
students = [...originalStudents];
console.log("\\n5. slice() - original:", [...students]);
const selectedStudents = students.slice(1, 4);
console.log("slice(1, 4) result:", selectedStudents, "| original remains:", [...students]);

// 6. splice(): adds/removes items in the original array.
students = [...originalStudents];
console.log("\\n6. splice() - before:", [...students]);
const removedBySplice = students.splice(2, 1, "Chaitanya");
console.log("Removed:", removedBySplice, "| after replacement:", [...students]);

// 7. indexOf(): returns the first index of an item, or -1.
console.log("\\n7. indexOf('Divya'):", originalStudents.indexOf("Divya"));

// 8. includes(): checks whether an item exists.
console.log("\\n8. includes('Harini'):", originalStudents.includes("Harini"));

// 9. join(): combines array elements into a string.
console.log("\\n9. join(' | '):", originalStudents.join(" | "));

// 10. concat(): combines arrays and returns a new array.
const newAdmissions = ["Kiran", "Lakshmi"];
console.log("\\n10. concat() - first array:", [...originalStudents]);
console.log("Second array:", [...newAdmissions]);
console.log("Combined:", originalStudents.concat(newAdmissions));

// 11. reverse(): reverses the array in place.
students = [...originalStudents];
console.log("\\n11. reverse() - before:", [...students]);
students.reverse();
console.log("reverse() - after:", [...students]);

// 12. sort(): sorts strings alphabetically in place.
students = [...originalStudents];
console.log("\\n12. sort() - before:", [...students]);
students.sort();
console.log("sort() - after:", [...students]);

// 13. forEach(): executes a callback for every array element.
console.log("\\n13. forEach() - student attendance list:");
originalStudents.forEach((name, index) => {
  console.log(`${index + 1}. ${name} - Present`);
});

// 14. map(): creates a new array by transforming each element.
const studentNameTags = originalStudents.map((name) => `Student: ${name}`);
console.log("\\n14. map() result:", studentNameTags);

// 15. filter(): creates a new array containing matching elements.
const studentsWithLongNames = originalStudents.filter((name) => name.length > 5);
console.log("\\n15. filter() - names longer than 5 characters:", studentsWithLongNames);

// 16. find(): returns the first matching element.
const firstLongName = originalStudents.find((name) => name.length > 5);
console.log("\\n16. find() - first name longer than 5 characters:", firstLongName);

// ------------------------------------------------------------
// 6. DISPLAY STUDENT INFORMATION IN THE HTML PAGE
// ------------------------------------------------------------

const studentProfile = {
  name: "Nivas Arimilli",
  rollNumber: "AI&DS-101",
  age: 21,
  course: "B.Tech - Artificial Intelligence & Data Science",
  college: "Engineering College",
  email: "nivas@example.com",
  year: "4th Year"
};

const studentDetailsElement = document.getElementById("studentDetails");
const studentFields = [
  ["Full name", studentProfile.name],
  ["Roll number", studentProfile.rollNumber],
  ["Age", studentProfile.age],
  ["Course", studentProfile.course],
  ["Institution", studentProfile.college],
  ["Email", studentProfile.email],
  ["Academic year", studentProfile.year]
];

studentDetailsElement.innerHTML = studentFields.map(([label, value]) => `
  <div class="detail">
    <span>${label}</span>
    <strong>${value}</strong>
  </div>
`).join("");

console.log("\\n========== STUDENT PROFILE ==========");
console.log(studentProfile);

// A separate live array is used by the page interaction.
let directoryStudents = [...originalStudents];

function renderStudentDirectory() {
  const listElement = document.getElementById("studentList");
  listElement.innerHTML = "";

  directoryStudents.forEach((name) => {
    const listItem = document.createElement("li");
    listItem.textContent = name;
    listElement.appendChild(listItem);
  });

  document.getElementById("studentCount").textContent = directoryStudents.length;
  document.getElementById("firstStudent").textContent = directoryStudents[0] || "—";
  document.getElementById("lastStudent").textContent =
    directoryStudents[directoryStudents.length - 1] || "—";
}

document.getElementById("addStudentBtn").addEventListener("click", () => {
  const input = document.getElementById("newStudent");
  const name = input.value.trim();

  if (name === "") {
    alert("Please enter a student name.");
    input.focus();
    return;
  }

  if (directoryStudents.some((student) => student.toLowerCase() === name.toLowerCase())) {
    alert("This student is already in the directory.");
    input.focus();
    return;
  }

  directoryStudents.push(name);
  console.log("Student added using push():", name);
  console.log("Updated directory:", [...directoryStudents]);
  renderStudentDirectory();
  input.value = "";
  input.focus();
});

document.getElementById("newStudent").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    document.getElementById("addStudentBtn").click();
  }
});

renderStudentDirectory();
console.log("\\nApplication loaded successfully.");
