const comment = () => {
  const url = "https://jsonplaceholder.typicode.com/posts";
  fetch(url)
    .then((response) => response.json())
    .then((json) => displayPost2(json));
};
const displayPost2 = (comments) => {
  // 1.Frist  aproch going at get parent elemnt
  const commentParent = document.getElementById("comment-parent");
  commentParent.innerText = "";
  comments.forEach((comment) => {
    // 2. second approch goin at Create new element
    const li = document.createElement("li");
    li.innerText = comment.title;
    // 3.Third approch going at add the child /li in comment-parent
    commentParent.append(li);
  });
};
