const numbers = [2, 3, 4, 5, 6];
// for (const num of numbers) {
//   const result = num * 2;
//   double.push(result);
// }

const doubleIt = (x) => x * 2;
const double = numbers.map(doubleIt);
// console.log(double);

const fiveTimes = numbers.map((x) => x * 5);
// console.log(fiveTimes);
const square = numbers.map((a) => a * a);
// console.log(square);

const friends = ["Minhaj", "Misuk", "MinarKhan", "Zabeds"];
const friendsLengths = friends.map((name) => name.length);
console.log(friendsLengths);
const fristLetter = friends.map((letter) => letter[0].toLowerCase());
console.log(fristLetter);
