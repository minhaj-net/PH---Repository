let height = [65, 98, 65, 69, 197, 1, 78];

function getMinHeight(number) {
  let minimum = height[0];
  for (const num of number) {
    if (num < minimum) {
      minimum = num;
    }
  }
  return minimum;
}
let result = getMinHeight(height);
console.log("This is the smallest number is ", result);
