let productDescription =
  "we have whole Sale shop,Here is store in Cotton ,Next month target is New Arrival stores,This is the limited adition";
if (productDescription.includes("cotton")) {
  console.log("Material: Cotton");
} else if (productDescription.includes("sale")) {
  console.log("Category: Sale Item");
} else if (productDescription.includes("new arrival")) {
  console.log("Status: New Arrival");
} else if (productDescription.includes("limited adition")) {
  console.log("Availability: Limited");
} else {
  console.log("Tag: General");
}
