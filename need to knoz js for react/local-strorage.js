const loadSubmitbtn = () => {
  const value = document.getElementById("value").value;
  const email = document.getElementById("email").value;

  localStorage.setItem(value, email);
  // localStorage.setItem("name", value);
  // localStorage.setItem("email", email);
  // value = "";
  // // sessionStorage.setItem("value", value);
  // console.log(value);
};
