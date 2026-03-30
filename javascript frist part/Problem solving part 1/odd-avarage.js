function oddAvg(numbers) {
  let even = [];
  for (let number of numbers) {
    if (number % 2 === 0) {
      even.push(number);
    }
  }
  // console.log(even);
  let sum = 0;
  for (let number of even) {
    sum = sum + number;
  }
  console.log(sum);
  let count = even.length;
  console.log(count);
  let avg = sum / count;
  return avg;
}

const numbers = [
  12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
  31, 32, 33, 34, 35, 36,
];
// console.log(numbers);
let avg = oddAvg(numbers);
console.log("average number of even is ", avg);
