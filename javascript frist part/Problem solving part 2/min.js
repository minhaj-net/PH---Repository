let prices = [10000, 20000, 25000, 30000, 35000, 5000, 100000];
function getmin(arr) {
  let min = prices[0];
  for (let num of arr) {
    if (num < min) {
      min = num;
    }
  }
  return min;
}
let result = getmin(prices);
console.log("This is the minimum price avobe this array", result);
