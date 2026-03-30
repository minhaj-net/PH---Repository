const students = [
  { id: 1, name: "Abul ", marks: 50 },
  { id: 2, name: "Cabul ", marks: 60 },
  { id: 3, name: "Kabul ", marks: 70 },
  { id: 4, name: "Babul ", marks: 80 },
  { id: 5, name: "mokbul ", marks: 90 },
];
const naMe = students.map((student) => student.name);
console.log(naMe);
const mark = students.map((x) => x.marks);
console.log(mark);

const goodStudents = students.filter((x) => x.marks >= 80);
console.log(goodStudents);
const fristGoosStuydent = students.find((x) => x.marks >= 80);
console.log(fristGoosStuydent);
