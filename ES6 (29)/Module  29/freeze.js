const employee = {
  name: "MINHAj",
  Designation: "QA",
  Salary: 36000,
  age: 22,
  Experience: 2,
};
Object.freeze(employee);
// delete employee.Salary;
delete employee.age;
delete employee.Experience;
// delete employee.Experience
console.log(employee);

employee.Salary += 5000;
console.log(employee);
