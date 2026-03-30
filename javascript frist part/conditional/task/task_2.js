const bmi = 20.4;

if (bmi < 18.5) {
  console.log("your are underweight");
} else {
  if (bmi >= 18.5 && bmi <= 24.9) {
    console.log("you are normal");
  } else {
    if (bmi >= 25 && bmi <= 29.9) {
      console.log("you are overeight");
    } else {
      console.log("you are obese");
    }
  }
}
