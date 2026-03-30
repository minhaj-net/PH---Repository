let products = [
  { name: "sampoo", price: 700, Quantity: 5 },
  { name: "chiruni", price: 400, Quantity: 5 },
  { name: "kakra", price: 500, Quantity: 5 },
  { name: "Fresh wash", price: 800, Quantity: 5 },
  { name: "wash", price: 1100, Quantity: 5 },
];

function getShopingTotal(arrr) {
  let sum = 0;
  for (const product of arrr) {
    const totalquantity = product.price * product.Quantity;
    sum = sum + totalquantity;
  }
  return sum;
}

let total = getShopingTotal(products);
console.log("This is the sum of number is:", total);
