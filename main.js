(() => {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Year ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Local time in Rionegro (Colombia has no daylight saving: UTC-5 all year) ---------- */
  const clock = document.getElementById("clock");
  if (clock) {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "America/Bogota" });
    const tick = () => { clock.textContent = `${fmt.format(new Date())} local time`; };
    tick();
    setInterval(tick, 30000);
  }

  /* ---------- Theme toggle (day paper / night watch) ---------- */
  const themeBtn = document.querySelector(".theme-toggle");
  const favicon = document.getElementById("favicon");
  const themeMetas = document.querySelectorAll('meta[name="theme-color"]');
  const systemLight = window.matchMedia("(prefers-color-scheme: light)");
  const storedTheme = () => { try { return localStorage.getItem("theme"); } catch (e) { return null; } };
  const applyTheme = (t) => {
    root.setAttribute("data-theme", t);
    const next = t === "light" ? "dark" : "light";
    if (themeBtn) themeBtn.setAttribute("aria-label", `Switch to ${next} theme`);
    if (favicon) favicon.setAttribute("href", `assets/favicon-${t}.svg?v=4`);
    themeMetas.forEach((m) => m.setAttribute("content", t === "light" ? "#f5efe2" : "#111726"));
  };
  applyTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const t = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      try { localStorage.setItem("theme", t); } catch (e) { /* private mode: theme still switches */ }
      if (!reduceMotion && document.startViewTransition) { document.startViewTransition(() => applyTheme(t)); return; }
      applyTheme(t);
    });
  }
  // Follow the OS setting until the visitor makes an explicit choice.
  systemLight.addEventListener?.("change", (e) => {
    const saved = storedTheme();
    if (saved !== "light" && saved !== "dark") applyTheme(e.matches ? "light" : "dark");
  });

  /* ---------- Bar: scrolled state and current section ---------- */
  const bar = document.querySelector(".bar");
  const onScroll = () => bar.classList.toggle("is-scrolled", window.scrollY > 24);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const links = [...document.querySelectorAll(".nav-links a[href^='#']")];
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => {
          const on = a.getAttribute("href") === `#${entry.target.id}`;
          a.classList.toggle("is-current", on);
          if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach((s) => sectionObserver.observe(s));

    // The email underline is drawn once, when it first scrolls into view.
    const mail = document.querySelector(".contact-mail");
    if (mail) {
      const mailObserver = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) { mail.classList.add("is-seen"); mailObserver.disconnect(); }
      }, { threshold: 0.6 });
      mailObserver.observe(mail);
    }
  }

  /* ---------- Mobile menu ---------- */
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-links");
  const mobile = window.matchMedia("(max-width: 820px)");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { setMenu(false); toggle.focus(); }
  });
  // Leaving the narrow layout while the menu is open must not leave the page locked.
  mobile.addEventListener?.("change", () => setMenu(false));

  /* ---------- Project filters ---------- */
  const filters = document.querySelectorAll(".filter");
  const projects = document.querySelectorAll(".project");
  const count = document.getElementById("filter-count");
  const label = { all: "All projects", software: "Software", games: "Games" };
  const report = (f) => {
    if (!count) return;
    const n = [...projects].filter((p) => !p.classList.contains("is-hidden")).length;
    count.textContent = `${label[f] || f}: ${n} of ${projects.length}`;
  };
  report("all");
  const apply = (f, animate) => {
    filters.forEach((b) => {
      const active = b.dataset.filter === f;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    projects.forEach((p) => {
      const show = f === "all" || p.dataset.tags.split(" ").includes(f);
      p.classList.toggle("is-hidden", !show);
      // A short fade answers the click so the visitor sees which entries changed.
      if (show && animate && !reduceMotion) p.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: "ease-out" });
    });
    report(f);
  };
  // The filter lives in the URL (?filter=games) so a filtered view can be shared.
  const known = [...filters].map((b) => b.dataset.filter);
  const initial = new URLSearchParams(location.search).get("filter");
  if (known.includes(initial) && initial !== "all") apply(initial, false);
  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      apply(f, true);
      const url = new URL(location.href);
      if (f === "all") url.searchParams.delete("filter"); else url.searchParams.set("filter", f);
      history.replaceState(null, "", url);
    });
  });
})();
