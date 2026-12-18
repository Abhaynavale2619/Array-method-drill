// Array Methods Drill
// Dataset: a small list of employee objects.
// Run with: node script.js

const employees = [
  { name: "Abhay", department: "IT", salary: 45000, age: 22 },
  { name: "Rahul", department: "HR", salary: 35000, age: 25 },
  { name: "Priya", department: "IT", salary: 60000, age: 24 },
  { name: "Aman", department: "Finance", salary: 50000, age: 23 },
  { name: "Sneha", department: "HR", salary: 40000, age: 26 },
  { name: "Viren", department: "IT", salary: 55000, age: 27 },
  { name: "Neha", department: "Finance", salary: 65000, age: 28 }
];

// 1. MAP: Get a list containing only employee names.
const employeeNames = employees.map(employee => employee.name);
console.log("1. Employee names:", employeeNames);

// 2. FILTER: Get all employees who work in the IT department.
const itEmployees = employees.filter(employee => employee.department === "IT");
console.log("2. IT employees:", itEmployees);

// 3. FILTER: Get employees earning more than 45,000.
const highEarners = employees.filter(employee => employee.salary > 45000);
console.log("3. Employees earning more than 45000:", highEarners);

// 4. REDUCE: Calculate the total salary bill.
const totalSalary = employees.reduce(
  (total, employee) => total + employee.salary,
  0
);
console.log("4. Total salary bill:", totalSalary);

// 5. REDUCE: Calculate the average employee salary.
const averageSalary = totalSalary / employees.length;
console.log("5. Average salary:", averageSalary);

// 6. SORT: Rank employees from highest salary to lowest.
// Copy the array first so the original employee list stays unchanged.
const salaryRanking = [...employees].sort(
  (first, second) => second.salary - first.salary
);
console.log("6. Employees ranked by salary (high to low):", salaryRanking);

// 7. FIND: Find the employee named Abhay.
const abhay = employees.find(employee => employee.name === "Abhay");
console.log("7. Employee named Abhay:", abhay);

// 8. SOME: Check whether at least one employee earns 60,000 or more.
const hasSalaryAtLeast60000 = employees.some(employee => employee.salary >= 60000);
console.log("8. Is there an employee earning at least 60000?", hasSalaryAtLeast60000);

// 9. EVERY: Check whether every employee is at least 18 years old.
const allAreAdults = employees.every(employee => employee.age >= 18);
console.log("9. Are all employees at least 18?", allAreAdults);

// 10. INCLUDES: Check whether IT is one of the departments.
const departments = employees.map(employee => employee.department);
const hasITDepartment = departments.includes("IT");
console.log("10. Does the IT department exist?", hasITDepartment);

// 11. FOREACH: Print each employee's name and department.
console.log("11. Employee directory:");
employees.forEach(employee => {
  console.log(`- ${employee.name} (${employee.department})`);
});
