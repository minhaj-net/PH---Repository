const phones = [
  { name: "samsung", price: 290000, camera: "12mp", color: "black" },
  { name: "redmi", price: 270000, camera: "12mp", color: "black" },
  { name: "IPhone", price: 920000, camera: "12mp", color: "black" },
  { name: "Vivo", price: 180000, camera: "12mp", color: "black" },
  { name: "relame", price: 320000, camera: "12mp", color: "black" },
  { name: "oppo", price: 320000, camera: "12mp", color: "black" },
];

function getCheapestPhone(phones) {
  let min = phones[0];
  for (const phone of phones) {
    if (min.price > phone.price) {
      min = phone;
    }
  }
  return min;
}
let result = getCheapestPhone(phones);
console.log("The cheapest Phone is:", result);
