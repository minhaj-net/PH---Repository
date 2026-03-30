function oddEven(numbers) {
  let even = [];
  for (const number of numbers) {
    if (number % 2 == 0) {
      even.push(number);
    }
  }
  console.log(even);
  let sum = 0;
  for (let sum of even) {
    sum = sum + numbers;
    console.log(sum);
  }
}

let numbers = [12, 13, 14, 15, 16, 17, 18];
let finalResult = oddEven(numbers);
console.log(finalResult);

console.log(Math.PI);
console.log(Math.abs(12));
console.log();
console.log();
console.log();
console.log();
console.log();
console.log();
console.log();
console.log();
