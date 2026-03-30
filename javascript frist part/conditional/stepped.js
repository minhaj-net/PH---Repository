const buyThisPrice = 10000;

if (buyThisPrice >= 5000) {
  const discount = (buyThisPrice * 10) / 100;
  const payAmount = buyThisPrice - discount;
  console.log(payAmount);
  // console.log(discount);
} else {
  console.log(buyThisPrice);
}
