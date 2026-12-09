document.documentElement.classList.add("js");

const burger = document.querySelector("[data-burger]");
const nav = document.querySelector("[data-nav]");

function setMenu(open) {
  nav.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
window.addEventListener("resize", () => { if (window.innerWidth > 820) setMenu(false); });

const items = document.querySelectorAll(".slot, .loop li, .anatomy, .timeline li, .box, .contact-links a");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
items.forEach((el) => el.classList.add("reveal"));

if (reduce || !("IntersectionObserver" in window)) {
  items.forEach((el) => el.classList.add("in"));
} else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  items.forEach((el) => io.observe(el));
}
