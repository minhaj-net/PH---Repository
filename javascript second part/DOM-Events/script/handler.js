const makeGreen = document
  .getElementById("btn-make-green")
  .addEventListener("mouseover", function () {
    document.body.style.backgroundColor = "green";
  });
const makeBlue = document
  .getElementById("make-blue")
  .addEventListener("mouseout", function () {
    document.body.style.backgroundColor = "blue";
  });
document.getElementById("make-red").addEventListener("mouseenter", function () {
  document.body.style.backgroundColor = "red";
});

document.getElementById("page-btn").addEventListener("click", function () {
  const pageTitle = document.getElementById("page-title");
  console.log(pageTitle);
  pageTitle.innerText = "This is the change document";
});
document.getElementById("login").addEventListener("click", function () {
  const userActivity = document.getElementById("user");
  userActivity.innerText = "User acces succesfully";
});
document.getElementById("btn-ubdate").addEventListener("click", function () {
  const nameInput = document.getElementById("input-name");
  const name = nameInput.value;
  const userInfo = document.getElementById("user-info");
  userInfo.innerText = name;
});
