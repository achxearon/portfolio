(() => {
  const year = String(new Date().getFullYear());
  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = year; });

  // Reuse the hero planet art in the About section
  const planet = document.querySelector(".art-top");
  const copy = document.querySelector(".about-planet pre");
  if (planet && copy) copy.textContent = planet.textContent;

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
  if (!out) return;

  const name = " </achxearon> ";
  const glyphs = "!<>-_\\/[]{}=+*^?#01";
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pick = () => glyphs[Math.floor(Math.random() * glyphs.length)];
  let timer;

  const start = () => {
    clearInterval(timer);

    // Span the whole window so the name sits in the middle of the screen
    out.style.left = `${-title.getBoundingClientRect().left}px`;
    out.style.width = `${document.documentElement.clientWidth}px`;

    // Measure one character, then work out how many fill the headline box
    const probe = document.createElement("span");
    probe.textContent = "0".repeat(10);
    out.replaceChildren(probe);
    const charWidth = probe.getBoundingClientRect().width / 10 || 10;
    const lineHeight = parseFloat(getComputedStyle(out).lineHeight) || 20;
    let cols = Math.max(name.length, Math.floor(out.clientWidth / charWidth));
    if ((cols - name.length) % 2) cols -= 1; // equal characters on both sides
    const rows = Math.max(1, Math.floor(out.clientHeight / lineHeight));
    const mid = Math.floor(rows / 2);
    const left = Math.floor((cols - name.length) / 2);
    const grid = Array.from({ length: rows }, () => Array.from({ length: cols }, pick));

    const before = document.createTextNode("");
    const mark = document.createElement("b");
    const after = document.createTextNode("");
    out.replaceChildren(before, mark, after);

    let step = 0;
    const draw = () => {
      const done = still ? name.length : Math.floor(step++ / 2);
      const lines = grid.map((row) => row.join(""));
      const line = lines[mid];
      before.data = [...lines.slice(0, mid), line.slice(0, left)].join("\n");
      mark.textContent = [...name].map((c, i) => (i < done ? c : pick())).join("");
      after.data = [line.slice(left + name.length), ...lines.slice(mid + 1)].join("\n");

      // Flicker a small share of the background characters
      grid.forEach((row) => row.forEach((_, i) => {
        if (Math.random() < 0.06) row[i] = pick();
      }));
    };

    draw();
    if (!still) timer = setInterval(draw, 60);
  };

  const stop = () => {
    if (!title.matches(":hover, :focus")) clearInterval(timer);
  };

  title.addEventListener("pointerenter", start);
  title.addEventListener("focus", start);
  title.addEventListener("pointerleave", stop);
  title.addEventListener("blur", stop);
})();
