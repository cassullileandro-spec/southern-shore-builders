/* Southern Shore Builders — main.js (v2) */

// ---------- Menu mobile ----------
const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");
navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", open);
});
nav.querySelectorAll(".nav__link").forEach((link) =>
  link.addEventListener("click", () => nav.classList.remove("is-open"))
);

// ---------- Link ativo do menu conforme a seção visível ----------
const sections = ["top", "about", "services", "projects", "reviews", "contact"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);
const navLinks = [...nav.querySelectorAll(".nav__link")];
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((l) =>
        l.classList.toggle("is-active", l.getAttribute("href") === "#" + entry.target.id)
      );
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);
sections.forEach((s) => sectionObserver.observe(s));

// ---------- Mini slider da intro (thumbs + progresso) ----------
const thumbs = [...document.querySelectorAll(".intro__thumb")];
const introIndex = document.getElementById("introIndex");
const introTotal = document.getElementById("introTotal");
const introProgress = document.getElementById("introProgress");
let current = 0;

const pad = (n) => String(n).padStart(2, "0");
introTotal.textContent = pad(thumbs.length);

function setSlide(i) {
  current = (i + thumbs.length) % thumbs.length;
  thumbs.forEach((t, idx) => t.classList.toggle("is-active", idx === current));
  introIndex.textContent = pad(current + 1);
  introProgress.style.width = ((current + 1) / thumbs.length) * 100 + "%";
}
setSlide(0);

document.getElementById("introPrev").addEventListener("click", () => setSlide(current - 1));
document.getElementById("introNext").addEventListener("click", () => setSlide(current + 1));
thumbs.forEach((t, idx) => t.addEventListener("click", () => setSlide(idx)));

// ---------- Filtros de projetos ----------
const filterButtons = [...document.querySelectorAll("#projectFilters .filter")];
const projectCards = [...document.querySelectorAll("#projectsGrid .project-card")];

filterButtons.forEach((btn) =>
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category.split(" ").includes(filter);
      card.classList.toggle("is-hidden", !match);
    });
  })
);

// ---------- Formulário do rodapé ----------
const signupForm = document.getElementById("signupForm");
const signupFeedback = document.getElementById("signupFeedback");
signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!signupForm.checkValidity()) {
    signupForm.reportValidity();
    return;
  }
  // TODO: integrar com backend / serviço de e-mail (ex.: Web3Forms, Formspree)
  signupFeedback.textContent = "Thank you! We received your request and will respond within 48 hours.";
  signupFeedback.classList.add("is-visible");
  signupForm.reset();
});

// ---------- Scroll reveal ----------
// Stagger: filhos de containers [data-reveal-stagger] entram em cascata
document.querySelectorAll("[data-reveal-stagger]").forEach((group) => {
  [...group.children]
    .filter((child) => child.hasAttribute("data-reveal"))
    .forEach((child, i) => child.style.setProperty("--reveal-delay", (i * 0.08).toFixed(2) + "s"));
});

const revealEls = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-revealed"));
}

// ---------- Ano no rodapé ----------
document.getElementById("year").textContent = new Date().getFullYear();
