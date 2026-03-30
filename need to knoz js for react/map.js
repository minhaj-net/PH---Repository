const products = [
  { name: "Samsung s 22", brand: "Samsung", Price: 22500, color: "Mat Yellow" },
  {
    name: "Iphone 15 pro max",
    brand: "Apple",
    Price: 122500,
    color: "OFF White",
  },
  { name: "Xaomi xi 10 pro", brand: "mi", Price: 26500, color: "Black" },
  { name: "Nokia Carbo ", brand: "Nokia", Price: 32500, color: "Blue" },
  { name: "OPPO A 53", brand: "OPPO", Price: 28500, color: "Mat Yellow" },
];

console.log(products);
const mapResult = products.map((produc) => {
  // const prices = produc.Price;
  console.log(produc.Price);
});
const result = products.map((product) => product.name);
console.log(result);
