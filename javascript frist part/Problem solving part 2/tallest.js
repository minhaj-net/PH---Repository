let height = [65, 98, 65, 69, 197, 78];

function getMaxHeight(number) {
  let max = height[0];
  for (const num of number) {
    if (num > max) {
      max = num;
    }
  }
  return max;
}

let max = getMaxHeight(height);
console.log("This is the biggest number of height", max);
