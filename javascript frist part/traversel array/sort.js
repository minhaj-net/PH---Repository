// let numbers = [6, 3, 2, 5, 4, 1];
// console.log(numbers);

// numbers.sort();
// console.log(numbers);

// let mans = ["Ebira", "Debria", "Cebria", "Bibria", "Abria"];
// console.log(mans);
// mans.sort();
// console.log(mans);

let age = [1, 5, 100, 15, 12, 8, 2, 28];
age.sort();
console.log(age);

let sortedAge = age.sort(function (a, b) {
  return a - b;
});
console.log(sortedAge);
