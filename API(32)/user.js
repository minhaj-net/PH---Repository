const loadUsers = () => {
  const url = "https://jsonplaceholder.typicode.com/users";
  fetch(url)
    .then((res) => res.json())
    .then((data) => displayed(data));
};
// {
//     "id": 6,
//     "name": "Mrs. Dennis Schulist",
//     "username": "Leopoldo_Corkery",
//     "email": "Karley_Dach@jasper.info",
//     "address": {
//         "street": "Norberto Crossing",
//         "suite": "Apt. 950",
//         "city": "South Christy",
//         "zipcode": "23505-1337",
//         "geo": {
//             "lat": "-71.4197",
//             "lng": "71.7478"
//         }
//     },
//     "phone": "1-477-935-8478 x6430",
//     "website": "ola.org",
//     "company": {
//         "name": "Considine-Lockman",
//         "catchPhrase": "Synchronised bottom-line interface",
//         "bs": "e-enable innovative applications"
//     }
// }
const displayed = (users) => {
  const parentContainer = document.getElementById("parent-container");
  parentContainer.innerHTML = "";
  users.forEach((user) => {
    console.log(user);
    const div = document.createElement("div");
    div.innerHTML = `
  <div class="gap-4">  
  <div class=" border-2 border-gray-300 grid grid-cols-4 m-4 p-4 rounded-lg shadow-xl"> 
     <h3> Name : ${user.name}</h3>
     <p>Email:  ${user.email}</p>
     <p>Postal:  ${user.address.zipcode}</p>
     <p>Contact:  ${user.phone}</p>
    </div>
 </div>
    `;
    parentContainer.append(div);
  });
};
