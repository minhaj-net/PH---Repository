function cubeNumber(number) {
  if (typeof number !== "string" && number <= 0) {
    return "invalid Code";
  }
  let results = number ** 3;
  return results;
}
let result = cubeNumber(-12);
console.log(result);
