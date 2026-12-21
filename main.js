(() => {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Year ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Theme toggle (Tokyo Night / Tokyo Night Day) ---------- */
  const themeBtn = document.querySelector(".theme-toggle");
  const favicon = document.getElementById("favicon");
  const themeMetas = document.querySelectorAll('meta[name="theme-color"]');
  const systemLight = window.matchMedia("(prefers-color-scheme: light)");
  const storedTheme = () => { try { return localStorage.getItem("theme"); } catch (e) { return null; } };
  const applyTheme = (t) => {
    root.setAttribute("data-theme", t);
    const next = t === "light" ? "dark" : "light";
    if (themeBtn) themeBtn.setAttribute("aria-label", `Switch to ${next} theme`);
    if (favicon) favicon.setAttribute("href", `assets/favicon-${t}.svg?v=3`);
    themeMetas.forEach((m) => m.setAttribute("content", t === "light" ? "#e1e2e7" : "#1a1b26"));
  };
  applyTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const t = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      try { localStorage.setItem("theme", t); } catch (e) { /* private mode: theme still switches */ }
      if (reduceMotion) { applyTheme(t); return; }
      if (document.startViewTransition) { document.startViewTransition(() => applyTheme(t)); return; }
      root.classList.add("theme-anim");
      applyTheme(t);
      setTimeout(() => root.classList.remove("theme-anim"), 500);
    });
  }
  // Follow the OS setting until the visitor makes an explicit choice.
  systemLight.addEventListener?.("change", (e) => {
    const saved = storedTheme();
    if (saved !== "light" && saved !== "dark") applyTheme(e.matches ? "light" : "dark");
  });

  /* ---------- Nav: scrolled state and current section ---------- */
  const nav = document.querySelector(".nav");
  let scrolled = null, ticking = false;
  const onScroll = () => {
    const isScrolled = window.scrollY > 24;
    if (isScrolled !== scrolled) { scrolled = isScrolled; nav.classList.toggle("is-scrolled", isScrolled); }
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  const links = [...document.querySelectorAll(".nav-links a[href^='#']")];
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === `#${entry.target.id}`));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach((s) => sectionObserver.observe(s));
  }

  /* ---------- Mobile menu ---------- */
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-links");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  /* ---------- Pillar spotlight follows the pointer ---------- */
  document.querySelectorAll(".pillar").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  /* ---------- Project filters ---------- */
  const filters = document.querySelectorAll(".filter");
  const projects = document.querySelectorAll(".project");
  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      filters.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      projects.forEach((p) => {
        const show = f === "all" || p.dataset.tags.split(" ").includes(f);
        p.classList.toggle("is-hidden", !show);
        // A short fade answers the click so the visitor sees which cards changed.
        if (show && !reduceMotion) {
          p.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: "ease-out" });
        }
      });
    });
  });

  /* ---------- Terminal: types the deploy once, then rests on the finished output ---------- */
  const term = document.getElementById("term");
  const terminal = document.querySelector(".terminal");
  const script = [
    ["cmd", "git push origin main"],
    ["out", "<span class='m'>→ CI pipeline triggered (GitHub Actions)</span>"],
    ["out", "  <span class='ok'>✓</span> lint        <span class='ok'>✓</span> unit tests   <span class='ok'>✓</span> build"],
    ["cmd", "docker build -t app:latest ."],
    ["out", "<span class='m'>  [+] Building</span> <span class='y'>18.4s</span> <span class='m'>(12/12)</span> <span class='ok'>FINISHED</span>"],
    ["cmd", "docker stack deploy -c stack.yml app"],
    ["out", "  Updating service <span class='v'>app_api</span>   replicas <span class='c'>3/3</span>"],
    ["out", "  Updating service <span class='v'>app_web</span>   replicas <span class='c'>2/2</span>"],
    ["out", "  <span class='o'>⚠</span> <span class='m'>rolling update, 1 task at a time</span>"],
    ["cmd", "curl -sI https://app.example.dev | head -1"],
    ["out", "  HTTP/2 <span class='ok'>200</span>  <span class='m'># via Caddy, TLS ✓</span>"],
    ["cmd", "ollama run llama3 \"summarize deploy\""],
    ["out", "  <span class='v'>Deployed 5 replicas, zero downtime.</span>"],
  ];
  const render = (lines) => lines.map(([kind, text]) =>
    kind === "cmd" ? `<span class='p'>❯</span> <span class='c'>${text}</span>` : text
  ).join("\n");
  const finish = () => {
    term.innerHTML = render(script);
    if (terminal) terminal.classList.add("is-done");
  };

  if (term) {
    if (reduceMotion) {
      finish();
    } else {
      let skipped = false;
      const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
      // Any click on the terminal jumps straight to the finished output.
      if (terminal) terminal.addEventListener("click", () => { skipped = true; finish(); });
      const run = async () => {
        await sleep(900); // let the hero entrance settle first
        const shown = [];
        for (const [kind, text] of script) {
          if (skipped) return;
          if (kind === "cmd") {
            const prev = render(shown);
            for (let i = 1; i <= text.length; i++) {
              if (skipped) return;
              term.innerHTML = (prev ? prev + "\n" : "") + `<span class='p'>❯</span> <span class='c'>${text.slice(0, i)}</span>`;
              await sleep(22 + Math.random() * 30);
            }
            shown.push([kind, text]);
            await sleep(260);
          } else {
            shown.push([kind, text]);
            term.innerHTML = render(shown);
            await sleep(180);
          }
        }
        finish();
      };
      run();
    }
  }
})();
