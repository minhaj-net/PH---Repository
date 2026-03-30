function sortMaker(arr) {
  if (arr[0] < 0 || arr[1] < 0) {
    return "Invalid Input";
  } else if (arr[0] === arr[1]) {
    return "Equal";
  } else if (arr[0] > 0 && arr[1] > 0) {
    arr.sort(function (a, b) {
      return b - a;
    });
  }
  return arr;
}

console.log(sortMaker([4, -2]));
