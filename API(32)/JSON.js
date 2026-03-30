// console.log("This is for checked");
// const person = {
//   name: "minhaj",
//   fruits: "Dalim",
//   dish: "Halim",
//   friends: ["halim", "kalim", "lamim"],
//   isRich: false,
//   money: 439900,
// };
// const personJSON = JSON.stringify(person);
// console.log(personJSON);
// console.log(typeof personJSON);

// const parseJSON = JSON.parse(personJSON);
// console.log(parseJSON, typeof parseJSON=
//
// .then((response) => response.json())
// .then((json) => console.log(json));
// console.log(result);

// fetch("https://jsonplaceholder.typicode.com/todos/1")
//   .then((res) => res.json())
//   .then((data) => console.log(data));
// const loadData = () => {
//   fetch("https://jsonplaceholder.typicode.com/todos/1")
//     .then((res) => res.json())
//     .then((data) => console.log(data));
// };
// fetch("https://jsonplaceholder.typicode.com/todos/1")
//   .then((response) => response.json())
//   .then((data) => console.log(data));

const loadData = () => {
  fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then((response) => response.json())
    .then((data) => console.log(data));
};

const loadPost = () => {
  const url = "https://jsonplaceholder.typicode.com/posts";
  fetch(url)
    .then((response) => response.json())
    .then((data) => console.log(data));
};
const post = () => {
  const url = "https://jsonplaceholder.typicode.com/posts";
  fetch(url)
    .then((rest) => rest.json())
    .then((data) => {
      console.log(data);
      displayPost1(data);
    });
};
const displayPost1 = (posts) => {
  // console.log(posts);
  posts.forEach((post) => {
    console.log(post);
  });
};
