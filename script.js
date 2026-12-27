const menuToggle = document.getElementById("menuToggle");
const navMenu = document.querySelector(".nav-menu");
const header = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id]");

// Stop each section just below the top menu
function setOffset() {
  if (header) document.documentElement.style.scrollPaddingTop = header.offsetHeight + "px";
}
setOffset();
window.addEventListener("resize", setOffset);

// Mobile menu
function setMenu(open) {
  navMenu.classList.toggle("active", open);
  menuToggle.classList.toggle("active", open);
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => setMenu(!navMenu.classList.contains("active")));
  navLinks.forEach(link => link.addEventListener("click", () => setMenu(false)));
}

// Highlight the current section in the menu
function highlight() {
  let current = "";
  const line = (header ? header.offsetHeight : 0) + 40;
  sections.forEach(s => {
    if (s.getBoundingClientRect().top <= line) current = s.id;
  });
  navLinks.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + current));
}
window.addEventListener("scroll", highlight);
highlight();

// Fade-in on scroll
if ("IntersectionObserver" in window) {
  const watcher = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("show");
        watcher.unobserve(e.target);
      }
    });
  });
  document.querySelectorAll(
    ".about-image, .about-content, .facility-card, .trainer-card, .plan-card, .gallery-item, .testimonial-card, .contact-content"
  ).forEach(el => {
    el.classList.add("reveal");
    watcher.observe(el);
  });
}
