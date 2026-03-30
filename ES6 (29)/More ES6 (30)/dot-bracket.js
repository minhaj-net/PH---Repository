const student = {
  name: "MINHAJ",
  "Home-address": "Kochu khet",
  marks: 90,
};

const marks = student.marks;
const adress = student["Home-address"];
console.log(adress);
console.log(marks);

console.log(student);

const student2 = {
  name: "vanga",
  adress: "Kochu khet",
  mother: {
    name: "Noor Jahan",
    age: 45,
    // worlplace: {
    //   cv: "Omok jaigai",
    //   mon: "osimpur",
    // },
  },
};

const moon = student2.mother.worlplace?.mon;

console.log(moon);
