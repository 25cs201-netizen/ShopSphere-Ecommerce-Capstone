import { products } from "./products.js";
import { currentRoute, routeToApp } from "./router.js";

const app = document.querySelector("#app");
const money = value => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
const getCart = () => JSON.parse(localStorage.getItem("shopsphere-cart") || "[]");
const saveCart = cart => { localStorage.setItem("shopsphere-cart", JSON.stringify(cart)); updateCartCount(); };

function updateCartCount() {
  document.querySelector("#cart-count").textContent = getCart().reduce((sum, item) => sum + item.quantity, 0);
}
function addToCart(id) {
  const cart = getCart();
  const found = cart.find(item => item.id === id);
  found ? found.quantity++ : cart.push({ id, quantity: 1 });
  saveCart(cart);
}
function productCard(p) {
  return `<article class="product-card">
    <a href="/product/${p.id}" data-link aria-label="View ${p.name}"><img src="${p.image}" alt="${p.name}" loading="lazy"></a>
    <div class="product-info"><p class="muted">${p.category}</p><h3>${p.name}</h3>
      <div class="price-row"><span class="price">${money(p.price)}</span>
        <div class="card-actions"><a class="small-button" href="/product/${p.id}" data-link>View</a>
        <button class="small-button primary" data-add="${p.id}">Add</button></div>
      </div>
    </div>
  </article>`;
}
function home() {
  return `<section class="hero"><div><p>DISCOVER YOUR EVERYDAY ESSENTIALS</p><h1>Good finds.<br>Better everyday.</h1>
    <p>Explore a curated collection of useful products for study, work and life.</p>
    <a class="button" href="/products" data-link>Explore products</a></div><div class="hero-art" aria-hidden="true">🛍️</div></section>
    <div class="section-heading"><h2>Featured products</h2><a href="/products" data-link>View all →</a></div>
    <section class="product-grid">${products.slice(0, 3).map(productCard).join("")}</section>`;
}
function catalog() {
  return `<div class="section-heading"><div><p class="muted">THE COLLECTION</p><h2>All products</h2></div></div>
    <div class="toolbar"><input id="search" type="search" placeholder="Search products…" aria-label="Search products">
      <select id="category" aria-label="Filter by category"><option value="all">All categories</option>
      ${[...new Set(products.map(p => p.category))].map(c => `<option>${c}</option>`).join("")}</select>
      <select id="sort" aria-label="Sort products"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div>
    <p id="result-count" class="muted" aria-live="polite"></p><section id="catalog-grid" class="product-grid">${products.map(productCard).join("")}</section>`;
}
function productPage(id) {
  const p = products.find(item => item.id === Number(id));
  if (!p) return `<section class="empty"><h2>Product not found</h2><a class="button" href="/products" data-link>Back to products</a></section>`;
  return `<div class="detail-layout"><img src="${p.image}" alt="${p.name}"><div><p class="muted">${p.category}</p><h1>${p.name}</h1>
    <p class="price">${money(p.price)}</p><p class="muted">${p.description}</p>
    <button class="button" data-add="${p.id}">Add to cart</button> <a class="button secondary" href="/products" data-link>Continue shopping</a></div></div>`;
}
function cartPage() {
  const cart = getCart();
  const rows = cart.map(item => {
    const p = products.find(x => x.id === item.id);
    return p ? `<article class="cart-row"><img src="${p.image}" alt="${p.name}"><div><h3>${p.name}</h3><span class="muted">${money(p.price)} each</span></div>
      <div class="cart-controls"><button class="small-button" data-qty="${p.id}" data-change="-1" aria-label="Decrease ${p.name} quantity">−</button>
      ${item.quantity} <button class="small-button" data-qty="${p.id}" data-change="1" aria-label="Increase ${p.name} quantity">+</button></div><strong>${money(p.price * item.quantity)}</strong></article>` : "";
  }).join("");
  const total = cart.reduce((sum, item) => { const p = products.find(x => x.id === item.id); return sum + (p ? p.price * item.quantity : 0); }, 0);
  return `<div class="section-heading"><h2>Your cart</h2><a href="/products" data-link>Continue shopping</a></div>
    ${rows || `<section class="empty"><h3>Your cart is empty</h3><p class="muted">Add something you like from the catalog.</p><a class="button" href="/products" data-link>Browse products</a></section>`}
    ${cart.length ? `<section class="cart-total"><h2>Total: ${money(total)}</h2><p class="muted">Demo checkout — no payment is collected.</p><button class="button" id="checkout">Place demo order</button></section>` : ""}`;
}
function about() {
  return `<section class="info-panel"><p class="muted">ABOUT THE PROJECT</p><h1>ShopSphere</h1>
    <p>A responsive product catalog built as a web development internship capstone. It demonstrates modular JavaScript, client-side routing, product search and filtering, cart state persistence, and deployment-ready configuration.</p>
    <a class="button" href="/products" data-link>Browse catalog</a></section>`;
}
function render() {
  const route = currentRoute();
  const parts = route.split("/").filter(Boolean);
  if (route === "/") app.innerHTML = home();
  else if (route === "/products") app.innerHTML = catalog();
  else if (parts[0] === "product" && parts[1]) app.innerHTML = productPage(parts[1]);
  else if (route === "/cart") app.innerHTML = cartPage();
  else if (route === "/about") app.innerHTML = about();
  else app.innerHTML = `<section class="empty"><h2>Page not found</h2><a class="button" href="/" data-link>Go home</a></section>`;
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === route || (route.startsWith("/product/") && a.getAttribute("href") === "/products")));
  app.focus({ preventScroll: true });
}
document.addEventListener("click", event => {
  const add = event.target.closest("[data-add]");
  if (add) { addToCart(Number(add.dataset.add)); add.textContent = "Added ✓"; }
  const qty = event.target.closest("[data-qty]");
  if (qty) {
    const id = Number(qty.dataset.qty), change = Number(qty.dataset.change);
    saveCart(getCart().map(x => x.id === id ? { ...x, quantity: x.quantity + change } : x).filter(x => x.quantity > 0));
    render();
  }
  if (event.target.id === "checkout") {
    localStorage.removeItem("shopsphere-cart"); updateCartCount(); render();
    app.insertAdjacentHTML("afterbegin", '<p class="notice">Demo order placed successfully. Thank you!</p>');
  }
});
function filterCatalog() {
  const search = document.querySelector("#search");
  if (!search) return;
  const update = () => {
    let list = [...products];
    const q = search.value.toLowerCase(), category = document.querySelector("#category").value, sort = document.querySelector("#sort").value;
    list = list.filter(p => (p.name + " " + p.category + " " + p.description).toLowerCase().includes(q) && (category === "all" || p.category === category));
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    document.querySelector("#catalog-grid").innerHTML = list.map(productCard).join("") || '<p class="empty">No matching products found.</p>';
    document.querySelector("#result-count").textContent = `${list.length} product(s) found`;
  };
  document.querySelector(".toolbar").addEventListener("input", update);
  document.querySelector(".toolbar").addEventListener("change", update);
  update();
}
document.querySelector("#year").textContent = new Date().getFullYear();
updateCartCount();
routeToApp(() => { render(); filterCatalog(); });
render();
filterCatalog();
