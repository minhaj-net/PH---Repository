const getData1 = new Promise((resolve, reject) => {
  const numb = Math.random() * 10;
  console.log("Genaretor Number1:", numb);
  if (numb > 1) {
    resolve({ numb1: numb });
  } else {
    reject({ err: "Data is not found1" });
  }
});
const getData2 = new Promise((resolve, reject) => {
  const numb = Math.random() * 10;
  console.log("Genaretor Number2:", numb);
  if (numb > 1) {
    resolve({ numb2: numb });
  } else {
    reject({ err: "Data is not found2" });
  }
});
const getData3 = new Promise((resolve, reject) => {
  const numb = Math.random() * 10;
  console.log("Genaretor Number3:", numb);
  if (numb > 1) {
    resolve({ numb3: numb });
  } else {
    reject({ err: "Data is not found3" });
  }
});
const getData4 = new Promise((resolve, reject) => {
  const numb = Math.random() * 10;
  console.log("Genaretor Number4:", numb);
  if (numb > 1) {
    resolve({ numb4: numb });
  } else {
    reject({ err: "Data is not found4" });
  }
});

Promise.all([getData1, getData2, getData3, getData4])
  .then((res) => console.log(res))
  .catch((err) => console.log(err));
