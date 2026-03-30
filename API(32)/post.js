const loadPosta = () => {
  const url = "https://jsonplaceholder.typicode.com/posts";
  fetch(url)
    .then((response) => response.json())
    .then((data) => displayed(data));
};
const displayed = (posts) => {
  posts.forEach((post) => {
    // step -1 . take the parent element of this area where new element stay
    const parentContainer = document.getElementById("parent-container");
    // step -2. create new element
    const div = document.createElement("div");
    div.innerHTML = `
     <div class="p-4 h-full border-1 border-gray-300  rounded-lg shadow-lg">
        <h1 class="font-extrabold text-[25px]">${post.title}</h1>
        <p class="text-gray-600 mt-4"> ${post.body}</p>
      </div>
    `;
    parentContainer.append(div);
  });
};
