const mySelf = {
  name: "Minhaj",
  age: 20,
  education: "xi",
  quality: {
    nameOfSubject: "physiology",
    subjectSemister: 8,
    reValuable: "thought",
    gratePoint: "4 out of 4",
    other: ["minhaj", "misuk", "others"],
  },
};

// console.log(mySelf);

// console.log(mySelf.quality);
const keys = Object.keys(mySelf.quality);
// console.log(keys);
const values = Object.values(mySelf.quality);
// console.log(values);

console.log(mySelf.quality.reValuable);

mySelf.name = "Misuk";
console.log(mySelf);

// console.log(mySelf.quality.other[1])="Minar";
mySelf.quality.other[1] = "minar";
console.log(mySelf.quality.other[1]);
console.log(mySelf.quality.other);
