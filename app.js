console.log("Mini Shop app started");

document.querySelectorAll("nav a").forEach((a) => {
  a.addEventListener("click", (e) => e.preventDefault());
});

async function loadProducts() {
  const res = await fetch(`${API_BASE}/products.json`);
  if (!res.ok) throw new Error("failed to load products");
  return res.json();
}

loadProducts().catch((err) => console.error(err));

function toggleTheme() {
  document.body.classList.toggle("dark");
}

function renderProducts(products) {
  const grid = document.getElementById("products");
  grid.innerHTML = products
    .map((p) => `<div class="card"><h3>${p.name}</h3><p>${formatPrice(p.price)}</p><button>Buy</button></div>`)
    .join("");
}

loadProducts().then(renderProducts).catch(console.error);

const spinner = document.getElementById("spinner");
spinner.hidden = true;

function formatPrice(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

document.addEventListener("keydown", (e) => {
  if (e.key === "t") toggleTheme();
});

window.addEventListener("error", (e) => {
  console.error("unhandled error:", e.message);
});

export { formatPrice, toggleTheme };

const API_BASE = "/api";

function addToCart(productId) {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  cart.push(productId);
  localStorage.setItem("cart", JSON.stringify(cart));
}

function cartCount() {
  return JSON.parse(localStorage.getItem("cart") || "[]").length;
}

function updateCartBadge() {
  document.getElementById("cart-badge").textContent = cartCount();
}
updateCartBadge();

document.getElementById("products").addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") addToCart(1);
  updateCartBadge();
});

function clearCart() {
  localStorage.removeItem("cart");
  updateCartBadge();
}

async function suggestDescription(name) {
  const res = await fetch(`${API_BASE}/suggest`, {
    method: "POST",
    headers: { "Authorization": `Bearer ${window.OPENAI_KEY || ""}` },
    body: JSON.stringify({ name }),
  });
  return res.text();
}

setTimeout(() => { spinner.hidden = true; }, 300);

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

function isDark() {
  return document.body.classList.contains("dark");
}

function debounce(fn, ms) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}

const debouncedLoad = debounce(loadProducts, 250);
