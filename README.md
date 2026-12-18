# Array Methods Drill

A beginner-friendly JavaScript exercise that uses array methods to answer questions about a list of employee objects.

## What the script does

The script answers these questions and prints every answer with a label:

1. What are all the employee names?
2. Which employees work in IT?
3. Who earns more than 45,000?
4. What is the total salary bill?
5. What is the average salary?
6. How are employees ranked by salary, highest to lowest?
7. What are the details of the employee named Abhay?
8. Does anyone earn at least 60,000?
9. Are all employees at least 18 years old?
10. Does the IT department exist?
11. What is the employee directory?

## Array methods used

- `map()` - creates a new array from employee names or departments.
- `filter()` - selects employees that match a condition.
- `reduce()` - calculates the total salary.
- `sort()` - ranks employees by salary.
- `find()` - returns the first matching employee.
- `some()` - checks whether at least one employee matches a condition.
- `every()` - checks whether all employees match a condition.
- `includes()` - checks whether a department is present.
- `forEach()` - prints each employee in the directory.

No `for`, `while`, or `do...while` loops are used. The salary ranking sorts a copied array (`[...employees]`) so the original dataset remains unchanged.

## How to run

1. Install Node.js if it is not already installed.
2. Open this folder in VS Code.
3. Open the terminal in the project folder.
4. Run:

   ```bash
   node script.js
   ```

5. Read the labelled answers in the terminal.

## Files

- `script.js` - employee data, array-method questions, and labelled console output.
- `README.md` - project explanation and run instructions.
