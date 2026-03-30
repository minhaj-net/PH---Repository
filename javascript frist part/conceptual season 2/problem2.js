// function matchFinder(string1, string2) {
//   if (string1.includes(string2)) {
//     return true;
//   } else
//   } else {
//     return false;
//   }
// }

// let result = matchFinder("John Doe", "ohn");
// console.log(result);

function matchFinder(string1, string2) {
  if (typeof string1 !== "string" || typeof string2 !== "string") {
    return "Please provide valid string";
  }
  if (string1.includes(string2)) {
    return true;
  } else {
    return false;
  }
}
let result = matchFinder(" JavaScript ", "Code");
console.log(result);
