// function inchToFeet(inch) {
//   let feet = inch / 12;
//   return feet;
// }
// let myHeight = inchToFeet(75);
// console.log(myHeight);

function inchToFeet2(inch) {
  const feet = inch / 12;
  const feetNUmber = parseInt(feet);
  const feetRemaing = inch % 12;
  const result = feetNUmber + " Feet " + feetRemaing + " inch";
  return result;
}
let minhajHeight = inchToFeet2(75);
console.log(minhajHeight);
