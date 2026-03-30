// function layerDiscountTotal(Quantity) {
//   const frist100Price = 100;
//   const secound100Price = 90;
//   const avobe200Price = 70;
//   if (Quantity <= 100) {
//     const total = Quantity * frist100Price;
//     return total;
//   } else if (Quantity <= 200) {
//     const
//   }
// }
// const result = layerDiscountTotal(99);
// console.log(result);

// function cashout(money) {
//   if (typeof money === "string" || money < 0) {
//     return "Invalid";
//   }
//   let charge = (money * 1.75) / 100;
//   return charge;
// }
// console.log(cashout(100));

function validcontact(contact) {
  if (
    contact.length === 11 &&
    contact.includes(" ") != true &&
    contact.startsWith("01") == true
  ) {
    return true;
  } else {
    return false;
  }
}
console.log(validcontact("01116851 3557"));
