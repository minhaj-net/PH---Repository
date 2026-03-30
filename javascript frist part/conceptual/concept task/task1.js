let cineplex = 20;
for (let i = 1; i <= 50; i++) {
  if (i % 3 === 0 || i % 5 === 0) {
    // console.log("Row" + "-" + "Primium row ✔✔");
    // console.log("price" + 800);
    let primium = "Row" + "-" + "Primium row ✔✔";
    console.log(primium);
    // } else if (primium) {
    //   console.log("price:" + 800);
  } else {
    console.log("Row" + "-" + "Normal row ");
    console.log("price" + 500);
  }
}

let totalIncome = 0;
for (i = 0; i <= 50; i++) {
  if (i % 3 === 0 || 1 % 5 === 0) {
    totalIncome = totalIncome + 800;
    // console.log(totalIncome);
  } else {
    totalIncome = totalIncome + 500;
    // console.log(totalIncome);
  }
}
console.log("Total:" + totalIncome);
