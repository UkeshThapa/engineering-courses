// 1. Products list
const products = [
  { id: 1, name: "Running Shoes", price: 65 },
  { id: 2, name: "Cotton T-Shirt", price: 20 },
  { id: 3, name: "Backpack", price: 45 },
  { id: 4, name: "Water Bottle", price: 15 }
];

// 2. Load saved cart from localStorage (or empty list)
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// 3. Show products on the page
document.getElementById("product-list").innerHTML = products.map(p => `
  <div class="product-card">
    <h3>${p.name}</h3>
    <p class="price">$${p.price}</p>
    <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
  </div>
`).join("");

// 4. Add item and save to localStorage
function addToCart(id) {
  const item = products.find(p => p.id === id);
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));
  showCart();
}

// 5. Clear cart and delete from localStorage
function clearCart() {
  cart = [];
  localStorage.removeItem("cart");
  showCart();
}

// 6. Show cart items and total price
function showCart() {
  let total = 0;
  let html = "";

  for (let item of cart) {
    total += item.price;
    html += `<li class="cart-item">${item.name} — $${item.price}</li>`;
  }

  document.getElementById("cart-items").innerHTML = html || "Cart is empty.";
  document.getElementById("cart-total").textContent = "$" + total;
}

// Run once when the page opens
showCart();