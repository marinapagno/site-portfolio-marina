document.getElementById("year").textContent = new Date().getFullYear();

/* ── Scroll: nav ──────────────────────────────────── */
const header = document.getElementById("site-header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

/* ── Reveal on scroll (Intersection Observer) ──────── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => {
  if (!el.closest(".hero-text")) revealObserver.observe(el);
});

/* ── Hero: stagger on load ────────────────────────── */
document.querySelectorAll(".hero-text > *").forEach((el, i) => {
  el.style.transitionDelay = `${0.1 + i * 0.18}s`;
  requestAnimationFrame(() =>
    requestAnimationFrame(() => el.classList.add("visible"))
  );
});

/* ── Project filter ───────────────────────────────── */
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    projectCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.category === filter;

      if (matches) {
        card.classList.remove("card-hidden");
        requestAnimationFrame(() => {
          requestAnimationFrame(() => card.classList.remove("card-hiding"));
        });
      } else {
        card.classList.add("card-hiding");
        
        card.addEventListener(
          "transitionend",
          (e) => {
            // Trava de segurança: só oculta se a transição for a de opacidade 
            // e se o card ainda estiver com a classe de sumiço
            if (e.propertyName === "opacity" && card.classList.contains("card-hiding")) {
              card.classList.add("card-hidden");
            }
          },
          { once: true }
        );
      }
    });
  });
});
