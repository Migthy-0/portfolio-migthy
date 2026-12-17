function reveal(el: Element) {
  el.classList.add("visible");
  el.querySelectorAll<HTMLElement>(".skill-bar-fill[data-level]").forEach((bar) => {
    bar.style.width = bar.dataset.level + "%";
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        reveal(entry.target);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal, .reveal-left").forEach((el) => {
  observer.observe(el);
});

// Keyboard/AT focus must never land on invisible content: reveal the pane
// that receives focus even before it scrolls into view.
document.addEventListener("focusin", (e) => {
  if (!(e.target instanceof Element)) return;
  const pane = e.target.closest(".reveal, .reveal-left");
  if (pane && !pane.classList.contains("visible")) {
    reveal(pane);
    observer.unobserve(pane);
  }
});

const sections = document.querySelectorAll<HTMLElement>("section[id]");
const navLinks = document.querySelectorAll<HTMLAnchorElement>(".nav-link[href^='#']");

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + entry.target.id
          );
        });
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

sections.forEach((s) => navObserver.observe(s));
