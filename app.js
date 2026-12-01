console.log("Mini Shop app started");

document.querySelectorAll("nav a").forEach((a) => {
  a.addEventListener("click", (e) => e.preventDefault());
});
