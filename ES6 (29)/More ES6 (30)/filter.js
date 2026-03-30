const number = [4, 8, 10, 12, 15, 67, 3456, 34, 76];
const graterThan20 = number.filter((x) => x > 20);
console.log(graterThan20);
const graterThan50 = number.filter((x) => x > 50);
console.log(graterThan50);
const even = number.filter((x) => x % 2 === 0);
console.log(even);
const oddNumber = number.filter((num) => num % 2 === 1);
console.log(oddNumber);
