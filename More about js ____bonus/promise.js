const getData = new Promise((resolve, reject) => {
  const num = Math.random() * 10;
  console.log("Genaretor Number:", num);
  if (num > 5) {
    resolve({ num: num });
  } else {
    reject({ err: "Data is not Available" });
  }
});
getData.then((data) => console.log(data)).catch((err) => console.log(err));
