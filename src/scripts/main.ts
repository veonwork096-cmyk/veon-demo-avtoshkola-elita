// Автошкола «Еліта» — small progressive enhancements. Without JS every block is visible and every link works.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Disclosures (<details>): «Написати» and the mobile menu — Esc, outside click, focus return */
const disclosures = Array.from(document.querySelectorAll<HTMLDetailsElement>("details[data-msg], details[data-mnav]"));
const closeAll = (except?: HTMLDetailsElement) => {
  disclosures.forEach((d) => { if (d !== except) d.open = false; });
};
disclosures.forEach((d) => {
  const summary = d.querySelector("summary");
  summary?.setAttribute("aria-expanded", "false");
  d.addEventListener("toggle", () => {
    summary?.setAttribute("aria-expanded", String(d.open));
    if (d.open) closeAll(d);
  });
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const open = disclosures.find((d) => d.open);
  if (open) { open.open = false; open.querySelector("summary")?.focus(); }
});
document.addEventListener("click", (e) => {
  const t = e.target as Node;
  disclosures.forEach((d) => { if (d.open && !d.contains(t)) d.open = false; });
});
// Mobile menu closes after an anchor is chosen
document.querySelectorAll<HTMLAnchorElement>("details[data-mnav] a[href^='#']").forEach((a) => {
  a.addEventListener("click", () => { const d = a.closest("details"); if (d) d.open = false; });
});

/* Effect 3 — hour scale: bars grow once on first view; the chevron marker follows the row under pointer */
const scale = document.querySelector<HTMLElement>("[data-scale]");
if (scale) {
  if (reduce || !("IntersectionObserver" in window)) scale.classList.add("is-in");
  else {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((en) => en.isIntersecting)) { scale.classList.add("is-in"); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(scale);
  }
  const marker = scale.querySelector<HTMLElement>("[data-marker]");
  const rows = Array.from(scale.querySelectorAll<HTMLElement>("[data-row]"));
  const moveTo = (row: HTMLElement) => {
    if (!marker) return;
    rows.forEach((r) => r.classList.toggle("is-current", r === row));
    const y = row.offsetTop + row.offsetHeight / 2 - marker.offsetHeight / 2;
    marker.style.transform = `translateY(${Math.round(y)}px)`;
  };
  const start = rows.find((r) => r.dataset.row === "40") ?? rows[0];
  if (start) {
    requestAnimationFrame(() => moveTo(start));
    window.addEventListener("resize", () => {
      const cur = rows.find((r) => r.classList.contains("is-current")) ?? start;
      moveTo(cur);
    }, { passive: true });
  }
  rows.forEach((r) => {
    r.addEventListener("pointerenter", () => moveTo(r));
    r.addEventListener("click", () => moveTo(r));
  });
}

/* Effect 4 — format switches (tabs). Without JS both panels of each group are shown. */
document.querySelectorAll<HTMLElement>("[data-tabs]").forEach((group) => {
  const tabs = Array.from(group.querySelectorAll<HTMLButtonElement>("[role='tab']"));
  const select = (tab: HTMLButtonElement, focus = false) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute("aria-controls") ?? "");
      if (panel) panel.hidden = !on;
    });
    if (focus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
        select(next, true);
      }
    });
  });
  const first = tabs.find((t) => t.getAttribute("aria-selected") === "true") ?? tabs[0];
  if (first) select(first);
  group.classList.add("is-ready");
});

/* Effect 5 — sticky call bar on phones: appears once the hero call button leaves the screen */
const bar = document.querySelector<HTMLElement>("[data-bar]");
const heroCall = document.querySelector<HTMLElement>("[data-hero-call]");
if (bar && heroCall && "IntersectionObserver" in window) {
  document.documentElement.classList.add("has-bar");
  const io = new IntersectionObserver(([en]) => {
    const show = !en.isIntersecting && en.boundingClientRect.top < 0;
    bar.classList.toggle("is-shown", show);
    if (!show) bar.querySelector<HTMLDetailsElement>("details")?.removeAttribute("open");
  });
  io.observe(heroCall);
} else if (bar) {
  bar.classList.add("is-shown");
}
