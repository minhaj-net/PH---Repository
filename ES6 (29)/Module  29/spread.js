const number = [12, 23, 45, 67, 86];
// console.log(number);
// console.log(...number);
const maX = Math.max(...number);
console.log(maX);
const max = Math.max(12, 34, 56, 122, 34, 67, 89);
// console.log(max);

const frist = [1, 2, 3, 4, 5];
const second = [6, 7, 8, 9, 10];
// frist.unshift(frist);
const all = [...frist, ...second];
console.log(all);
// console.log(frist);
