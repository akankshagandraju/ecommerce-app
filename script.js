function addToCart(product){

let li=document.createElement("li");

li.textContent=product;

document.getElementById("cart").appendChild(li);

alert(product + " added to cart");

}