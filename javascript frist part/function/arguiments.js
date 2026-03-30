function doubleIt(number) {
  let doubled = number * 2;
  console.log(number, doubled);
}
doubleIt(30);
console.log("----------------------------------");
doubleIt(987);
console.log("----------------------------------");
doubleIt(9875);

let money = 8999;
doubleIt(money);

function diffrance(x, y) {
  let diffrant = x - y;
  console.log(
    "Father age:",
    x,
    "-",
    "My age:",
    y,
    "This is the diffrant is:",
    diffrant
  );
}

// diffrance(40, 10);
let myAge = 19;
let fatherAge = 46;

diffrance(fatherAge, myAge);
