const handleAddProduct = () => {
  const productEl = document.getElementById("products");
  const quantityEl = document.getElementById("quantity");
  const product = productEl.value;
  const quantity = quantityEl.value;
  console.log("Products add", product, quantity);
  productEl.value = "";
  quantityEl.value = "";
};
