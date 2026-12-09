document.documentElement.classList.add("js");

const side = document.querySelector(".side");
const burger = document.querySelector("[data-burger]");
const links = [...document.querySelectorAll("[data-link]")];

function setMenu(open) {
  side.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
side.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
window.addEventListener("resize", () => { if (window.innerWidth > 960) setMenu(false); });

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const items = document.querySelectorAll(".card, .steps li, .report, .timeline li, .panel, .contact-links a");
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
  }, { threshold: 0.1 });
  items.forEach((el) => io.observe(el));
}

if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((l) => l.classList.toggle("active", l.dataset.link === entry.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  links.forEach((l) => { const s = document.getElementById(l.dataset.link); if (s) spy.observe(s); });
}
