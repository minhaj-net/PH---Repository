function milesToKm(miles) {
  const kilometer = miles / 1.6;
  const kilometerNUmber = parseInt(kilometer);
  const kilometerRemaing = miles % 1.6;
  const result =
    kilometerNUmber + " KM " + kilometerRemaing.toFixed(2) + " miles";
  return result;
}
let finalResult = milesToKm(60);
console.log(finalResult);

function kilometrToMiles(kilo) {
  const kilometerToMile = kilo * 0.6213711922;
  return kilometerToMile;
}
const result = kilometrToMiles(20);
console.log(result);
