// const age = 10;

// if (age >= 18) {
//   console.log("you can give a vote ");
// } else {
//   console.log("ghumaiya thako");
// }

// age >= 20 ? console.log("you can vote") : console.log("ghumaiya thako");
let price = 1100;
const isLeader = true;

// if (isLeader === true) {
//   price = 0;
// } else {
//   price = price + 100;
// }

// price = isLeader === true ? 0 : price + 100;
// console.log(price);

// if (isLeader === true) {
//   if (price > 1000) {
//     price = price / 2;
//   } else {
//     price = 0;
//   }
// } else {
//   price = price + 100;
// }

price = isLeader === true ? (price > 1000 ? price / 2 : 0) : price + 100;

console.log(price);
