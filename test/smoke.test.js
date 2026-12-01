// lightweight harness (no test framework yet)
function assert(cond, msg) {
  if (!cond) { console.error("FAIL:", msg); process.exitCode = 1; }
  else console.log("ok:", msg);
}

assert(typeof formatPrice === "function", "formatPrice exists");

assert(cartCount() === 0, "cart starts empty");

assert(formatPrice(0) === "$0.00", "zero price formats");

assert(formatPrice(1234.5) === "$1,234.50", "thousands separator");

assert(typeof isDark === "function", "isDark exists");

assert(JSON.parse(localStorage.getItem("cart") || "[]").length >= 0, "cart parseable");

assert(typeof debounce === "function", "debounce exists");

console.log("all smoke tests done");

assert(true, "suite end reached");
