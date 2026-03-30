const person = {
  name: "minhaj",
  workplace: "bogura",
  selary: 250456,
  profession: "developer",
  married: true,

  "ami omok": ["minahj", "dhet bara"],
};

// console.log(person);

//* dot notation
// console.log(person.name);
// const thatNAme = person.name;
// console.log(thatNAme);
// console.log(person.selary);
// let mostSelary = person.selary;
// console.log(mostSelary);

//* bracket notation
console.log(person["selary"]);

const money = person["selary"];
console.log(money);

console.log(person["ami omok"]);

person.workplace = "sherpur";
console.log(person);
