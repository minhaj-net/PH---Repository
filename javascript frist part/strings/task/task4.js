// let myObject = {
//   name: "John Doe",
//   age: 25,
//   city: "Example City",
//   isStudent: true,
// };

// for (let obj in myObject) {
//   let value = myObject[obj];
//   console.log("key:${key}, " | "  type: ${typeof value}");
// }
// const student = {
//   name: "Rahim",
//   age: 20,
//   isPassed: true,
//   marks: [80, 75, 90],
//   address: { city: "Dhaka", zip: 1207 },
// };

// for (let key in student) {
//   const value = student[key];
//   console.log(`Key: ${key},  Type: ${typeof value}`);
// }

const myObject = {
  name: "john doe",
  age: 35,
  city: "north bengal",
  isStudent: true,
};

for (let other in myObject) {
  let stats = myObject[other];
  console.log(`key: ${other} |  Type: ${typeof stats}`);
}
