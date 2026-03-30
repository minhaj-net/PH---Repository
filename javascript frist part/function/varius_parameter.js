function evenSizeStrings(str) {
  let sized = str.length;
  console.log(str, sized);

  if (sized % 2 === 0) {
    console.log("This string is even");
    return true;
  } else {
    console.log("This number is odd");
    return false;
  }
}
evenSizeStrings("Minhaj");

function doubleOrTripple(number, double) {
  if (double === true) {
    let result = number * 2;
    return result;
  } else {
    let result = number * 3;
    return result;
  }
}

let finalResult = doubleOrTripple(12, false);
console.log(finalResult);
