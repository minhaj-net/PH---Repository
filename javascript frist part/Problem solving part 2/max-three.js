const salman = 278;
const shuvo = 188;
const abul = 98;

if (salman > shuvo && salman > abul) {
  console.log("This is salman's big number is", salman);
} else if (shuvo > salman && shuvo > abul) {
  console.log("This is shuvo's big number is ", shuvo);
} else {
  console.log("This is abul's bug number is", abul);
}

function getThreeMax(num1, num2, num3) {
  if (num1 > num2 && num1 > num3) {
    return num1;
  } else if (num2 > num1 && num2 > num3) {
    return num2;
  } else {
    return num3;
  }
}

let mxNumber = getThreeMax(78, 88, 98);
console.log("This is the bigger number ", mxNumber);

const maxnum = Math.max(12, 45, 78, 98, 65, 32, 15, 489, 58, 58785);
console.log("THis is the biggest number of this element ", maxnum);
