const ticketFare = 800;
const age = 21;
let studentsDiscount = 0.4;

if (age < 10) {
  console.log("free");
} else if (studentsDiscount == 0.5) {
  let studentsDiscount = (ticketFare * 50) / 100;
  let peyAmount = ticketFare - studentsDiscount;
  console.log(peyAmount);
} else if (age >= 60) {
  let seniorCitizenDicount = (ticketFare * 15) / 100;
  let peyamount = ticketFare - seniorCitizenDicount;
  console.log(peyamount);
} else {
  console.log(ticketFare);
}
