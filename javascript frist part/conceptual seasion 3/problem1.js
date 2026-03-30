function cashOut(money) {
  if (typeof money || money < 0) {
    return "Invalid";
  }
  let chargeRate = 1.75;
  let charge = (money * chargeRate) / 100;
  return charge;
}
let result = cashOut("999");
console.log(result);
