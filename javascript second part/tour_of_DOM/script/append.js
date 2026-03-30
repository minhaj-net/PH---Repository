const container = document.getElementById("main-container");
console.log(container);

const newElement = document.createElement("section");
container.appendChild(newElement);

// added h1/heading tag
const h1 = document.createElement("h1");
h1.innerText = "Places where i will visit";
newElement.appendChild(h1);

// add un ordered list on section
const ul = document.createElement("ul");
newElement.appendChild(ul);
//add li
const li1 = document.createElement("li");
li1.innerText = "Cox's Bazar";
ul.appendChild(li1);
// list iteam 2
const li2 = document.createElement("li");
li2.innerText = "Bandor Ban";
ul.appendChild(li2);
// list iteam 3
const li3 = document.createElement("li");
li3.innerText = "Sundar Ban";
ul.appendChild(li3);
// list iteam li4
const li4 = document.createElement("li");
li4.innerText = "Shylet";
ul.appendChild(li4);
// list iteam 5
const li5 = document.createElement("li");
li5.innerText = "Zaf Long";
ul.appendChild(li5);
// list iteam 6
const li6 = document.createElement("li");
li6.innerText = "Bandor Ban";
ul.appendChild(li6);

container.appendChild(newElement);

const bookSection = document.createElement("section");
bookSection.innerHTML = `
<h1> There is my favorite book here</h1>
<ul>
    <li>Physics </li>
    <li>Chemistry </li>
    <li>Biology </li>
    <li>Math </li>
    <li>Higher MAth </li>
</ul>
`;

container.appendChild(bookSection);
