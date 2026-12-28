// MURAX GROUP interactions — navigation and selected-work slider
(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#main-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("open", !open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }));
  }

  const track = document.querySelector("#workTrack");
  const dots = [...document.querySelectorAll(".work-dot")];
  const prev = document.querySelector("#workPrev");
  const next = document.querySelector("#workNext");
  const slider = document.querySelector(".work-slider");
  if (!track || !dots.length) return;

  let index = 0;
  let timer = null;
  const slides = [...track.children];
  const show = (nextIndex) => {
    index = (nextIndex + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === index);
      if (i === index) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  };
  const stop = () => { if (timer) clearInterval(timer); timer = null; };
  const start = () => {
    stop();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer = setInterval(() => show(index + 1), 4800);
    }
  };
  prev?.addEventListener("click", () => { show(index - 1); start(); });
  next?.addEventListener("click", () => { show(index + 1); start(); });
  dots.forEach((dot, i) => dot.addEventListener("click", () => { show(i); start(); }));
  slider?.addEventListener("mouseenter", stop);
  slider?.addEventListener("mouseleave", start);
  slider?.addEventListener("focusin", stop);
  slider?.addEventListener("focusout", start);
  document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
  show(0);
  start();
})();


// Compact image slider beside "Ideas made visible".
// This is separate from, and does not replace, the project cards below.
(() => {
  const track = document.querySelector("#miniSliderTrack");
  const count = document.querySelector("#miniSliderCount");
  const progress = document.querySelector("#miniSliderProgress");
  const slider = document.querySelector(".work-mini-slider");
  if (!track || !count || !progress || !slider) return;
  const slides = [...track.children];
  let index = 0;
  let timer = null;
  const show = (n) => {
    index = (n + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    count.textContent = `${String(index + 1).padStart(2,"0")} / ${String(slides.length).padStart(2,"0")}`;
    progress.style.width = `${((index + 1) / slides.length) * 100}%`;
  };
  const stop = () => { if (timer) clearInterval(timer); timer = null; };
  const start = () => {
    stop();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer = setInterval(() => show(index + 1), 3600);
    }
  };
  slider.addEventListener("mouseenter", stop);
  slider.addEventListener("mouseleave", start);
  slider.addEventListener("focusin", stop);
  slider.addEventListener("focusout", start);
  document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
  show(0);
  start();
})();
