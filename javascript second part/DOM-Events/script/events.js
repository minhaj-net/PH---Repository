function makeGreen() {
  document.body.style.background = "green";
}

function makeRed() {
  document.body.style.background = "red";
}

//option 3 for handeling event

const btnMakePruple = document.getElementById("btn-make-purple");
btnMakePruple.onclick = function makePruple() {
  document.body.style.backgroundColor = "purple";
};

const btnMakeYellow = document.getElementById("btn-make-yellow");
btnMakeYellow.onclick = makeYellow;
function makeYellow() {
  document.body.style.backgroundColor = "yellow";
}

document
  .getElementById("btn-make-gold")
  .addEventListener("click", function makegold() {
    document.body.style.backgroundColor = "#3E0703";
  });

// addEventListener event option 5

document
  .getElementById("unknown")
  .addEventListener("click", function unknown1() {
    document.body.style.backgroundColor = "#2F5249";
  });

const forPractise = document
  .getElementById("practise")
  .addEventListener("click", function () {
    document.body.style.backgroundColor = "#0F0E0E";
  });
