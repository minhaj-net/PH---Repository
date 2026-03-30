function findAddress(obj) {
  return `${obj.street},${obj.house},${obj.society}`;
}

// let address = {
//   street: 10,
//   house: "15A",
//   society: " Earth Perfect",
// };

console.log(findAddress({ street: 10, society: "Earth Perfect" }));
// findAddress({ street: 10, house: "15A", society: "Earth Perfect" })
