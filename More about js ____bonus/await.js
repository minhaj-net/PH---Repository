async function getData() {
  console.log("one");
  console.log("Two");
  // console.log("Three");
  fetch(`https://jsonplaceholder.typicode.com/users`)
    .then((res) => res.json())
    .then((data) => console.log("Got the value", data[0]));
  // const res = await fetch(`https://jsonplaceholder.typicode.com/users`);
  // const data = await res.json();
  // console.log("Got data value", data[0]);
  console.log("Four");
  console.log("Five");
}
// getData();

const getData2 = async () => {
  console.log(1);
  console.log(2);
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log("Got data", data.length);
  } catch (err) {
    console.log("Where ever has an error ");
  }
  console.log(4);
  console.log(5);
};
getData2();
