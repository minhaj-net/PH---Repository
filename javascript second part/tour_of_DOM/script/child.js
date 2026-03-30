//create new element and set it msotly
const newChild = document.createElement("li");
newChild.innerText = "There is no player name this is for check";
//Find the parrent where we added this new element
const addElement = document.getElementById("player-list");
// finaly use append method for add
addElement.append(newChild);
