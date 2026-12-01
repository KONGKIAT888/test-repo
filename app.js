console.log("Mini Shop app started");

document.querySelectorAll("nav a").forEach((a) => {
  a.addEventListener("click", (e) => e.preventDefault());
});

async function loadProducts() {
  const res = await fetch("/api/products.json");
  if (!res.ok) throw new Error("failed to load products");
  return res.json();
}

loadProducts().catch((err) => console.error(err));

function toggleTheme() {
  document.body.classList.toggle("dark");
}
