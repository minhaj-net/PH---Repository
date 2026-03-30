// let smoker = ["Minhaj", "Abul", "Kabul", "Cabil", "Minhaj", "Abul"];

// function noDouble(arr) {
//   let unique = [];
//   for (const iteam of arr) {
//     if (unique.includes(iteam) === false) {
//       unique.push(iteam);
//     }
//   }

//   return unique;
// }

// let result = noDouble(smoker);
// console.log(result);

let number = [
  12, 15, 12, 48, 12, 45, 65, 48, 32, 56, 32, 84, 84, 84, 154, 258, 3655, 1258,
];

function noDoubleNumer(array) {
  let unique1 = [];
  for (const iteam of array) {
    if (unique1.includes(iteam) === false) {
      unique1.push(iteam);
    }
  }
  let sum = 0;
  for (const number1 of unique1) {
    sum = sum + number1;
  }
  console.log(sum);
  let count = unique1.length;
  console.log(count);
  let avg = sum / count;
  console.log(avg);
  return unique1;
}

let finalResult = noDoubleNumer(number);
console.log(finalResult);
