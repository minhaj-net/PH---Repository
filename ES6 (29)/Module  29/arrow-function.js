const addition = function (num1, num2) {
  const sum = num1 + num2;
  return sum;
};
// const result = addition(40, 50);
// console.log(result);

//  arrow function
const multiplyDo = (nm1, nm2) => nm1 * nm2;
const result2 = multiplyDo(2, 3);
// console.log(result2);

const substract = (num1, num2) => num1 - num2;
const output = substract(50, 40);
// console.log(output);
const isFristBig = (x, y) => x > y;
const finalOut = isFristBig(14, 13);
console.log(finalOut);

const division = (x, y) => {
  return x / y;
};
const output2 = division(50, 2);
console.log(output2);
