// function isLeepYear(year) {
//   if (year % 4 === 0) {
//     return true;
//   } else {
//     return false;
//   }
// }

// let hurrrahLeepYear = isLeepYear(22);
// console.log(hurrrahLeepYear);

function isLeepYear(year) {
  if (year % 100 !== 0 && year % 4 === 0) {
    return true;
  } else if (year % 400 === 0) {
    return true;
  } else {
    return false;
  }
}
let leep1 = isLeepYear(2300);
let leep2 = isLeepYear(2052);
let leep3 = isLeepYear(2400);
console.log(leep1);
console.log(leep2);
console.log(leep3);
