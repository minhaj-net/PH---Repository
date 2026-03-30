function isEven(number) {
  if (number % 2 === 0) {
    return true;
  } else {
    return false;
  }
}

// console.log(isEven(100));
// console.log(isEven(7));

function isOdd(number1) {
  if (number1 % 2 === 1) {
    return true;
  }
  return false;
}

console.log(isOdd(100));
console.log(isOdd(7));
