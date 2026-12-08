let products = ["Laptop", "Phone", "Headphones", "Monitor"]

let first = products.find(function logFirstProduct(gadget){
  return gadget == 'Laptop';
})
console.log(first);

function addProduct(name){
  products.push(name);
}
addProduct("Tablet");
console.log(products);

function updateProductName(update){
  products.splice(0, 1, update);
}
updateProductName("Airpods");
console.log(products);

function removeLastProduct(){
  products.pop();
}
removeLastProduct();
console.log(products);
