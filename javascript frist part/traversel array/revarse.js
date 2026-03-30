let num = [1, 2, 3, 4, 5, 6, 7, 8, 9];

let reversed = [];

for (let i = 0; i < num.length; i++) {
  // console.log(num[i]);
  reversed.unshift(num[i]);
}

console.log(reversed);
