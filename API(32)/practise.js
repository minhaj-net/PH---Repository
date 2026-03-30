const post1 = () => {
  const url = "https://jsonplaceholder.typicode.com/posts";
  fetch(url)
    .then((rest) => rest.json())
    .then((data) => {
      console.log(data);
      displayPost(data);
    });
};
const displayPost = (posts) => {
  // console.log(posts);
  posts.forEach((post) => {
    console.log(post);
  });
};
