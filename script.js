(() => {
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  const items = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
    items.forEach((item) => observer.observe(item));
  }

  const sections = [...document.querySelectorAll("main section[id]")];
  const links = [...document.querySelectorAll(".site-nav a")];
  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          if (link.getAttribute("href") === `#${entry.target.id}`) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    }, { rootMargin: "-42% 0px -48% 0px" });
    sections.forEach((section) => spy.observe(section));
  }
})();

(() => {
  const title = document.querySelector("#hero-title");
  const out = title && title.querySelector(".swap-b");
  if (!out || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const text = out.textContent;
  const glyphs = "!<>-_\\/[]{}=+*^?#";
  let timer;
  const decode = () => {
    clearInterval(timer);
    let step = 0;
    timer = setInterval(() => {
      const done = Math.floor(step++ / 2);
      out.textContent = [...text].map((c, i) => (i < done ? c : glyphs[Math.floor(Math.random() * glyphs.length)])).join("");
      if (done >= text.length) clearInterval(timer);
    }, 28);
  };
  title.addEventListener("pointerenter", decode);
  title.addEventListener("focus", decode);
})();
