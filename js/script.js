const btn = document.querySelector(".hamburger");
const menu = document.getElementById("spMenu");

function closeMenu() {
  btn.setAttribute("aria-expanded", "false");
  menu.hidden = true;
}

btn?.addEventListener("click", () => {
  const expanded = btn.getAttribute("aria-expanded") === "true";
  btn.setAttribute("aria-expanded", String(!expanded));
  menu.hidden = expanded;
});

menu?.addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (a) closeMenu();
});

window.addEventListener("resize", () => {
  if (window.matchMedia("(min-width: 900px)").matches) closeMenu();
});
