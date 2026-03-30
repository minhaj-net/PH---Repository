const age = 17;
const price = 5000;

if (age <= 12) {
  console.log("you can eat for free ");
} else if (age > 50) {
  const discount = (price * 20) / 100;
  const peyAmount = price - discount;
  console.log(peyAmount);
} else if (price >= 5000) {
  const discount = (price * 18) / 100;
  const peyAmount = price - discount;
  console.log(peyAmount);
} else {
  console.log(price);
}
