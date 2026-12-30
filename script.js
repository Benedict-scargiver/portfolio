document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector(".site-nav");
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function closeMenu() {
    navLinks?.classList.remove("active");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation menu");
    if (menuButton) menuButton.textContent = "☰";
  }

  menuButton?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("active");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    menuButton.textContent = open ? "✕" : "☰";
  });

  navLinks?.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", closeMenu);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
  document.addEventListener("click", event => {
    if (nav && !nav.contains(event.target)) closeMenu();
  });
  window.matchMedia("(min-width: 801px)").addEventListener("change", event => {
    if (event.matches) closeMenu();
  });

  const updateNav = () => nav?.classList.toggle("scrolled", window.scrollY > 30);
  window.addEventListener("scroll", updateNav, { passive: true });
  updateNav();

  // Reveal content only when animations are supported and preferred.
  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".section .card, .section .skill-card").forEach(el => {
      el.classList.add("reveal");
      observer.observe(el);
    });
  }

  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window) {
    const activeObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks?.querySelectorAll("a").forEach(link => {
          link.classList.toggle("active-link", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: "-15% 0px -65% 0px" });
    sections.forEach(section => activeObserver.observe(section));
  }

  const likeButton = document.getElementById("likeBtn");
  const count = document.getElementById("reactionCount");
  let likes = 0;
  likeButton?.addEventListener("click", () => {
    likes += 1;
    if (count) count.textContent = String(likes);
    likeButton.classList.add("liked");
    window.setTimeout(() => likeButton.classList.remove("liked"), 250);
  });

  document.getElementById("contactBtn")?.addEventListener("click", () => {
    window.location.href = "mailto:nzee987@gmail.com";
  });
});
