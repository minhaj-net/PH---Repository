function validContact(contact) {
  if (Array.isArray(contact) || typeof contact === "boolean") {
    return "Invalid";
  } else if (
    contact.length === 11 &&
    contact.includes(" ") === false &&
    contact.startsWith("01") === true
  ) {
    return true;
  } else {
    return false;
  }
}
let result = validContact(["01987654321"]);
console.log(result);
