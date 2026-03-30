console.log(1);
console.log(2);
const timeOutId = setTimeout(() => {
  console.log(3);
}, 5000);
const timeOutId1 = setTimeout(() => {
  console.log(456);
}, 10000);
console.log("Time out id ", timeOutId, timeOutId1);
console.log(4);
console.log(5);
