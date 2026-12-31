const body = document.body;
const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
const themeToggle = document.querySelector<HTMLButtonElement>("#theme-toggle");
const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');

let theme = root.dataset.theme === "dark" ? "dark" : "light";

const applyTheme = () => {
  const dark = theme === "dark";
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  themeColor?.setAttribute("content", dark ? "#0f0e0c" : "#f5f2ea");
  themeToggle?.setAttribute("aria-pressed", String(dark));
  themeToggle?.setAttribute(
    "aria-label",
    dark ? "Switch to light theme" : "Switch to dark theme",
  );
};

themeToggle?.addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {
    // Storage can be unavailable; the theme still applies for this page.
  }
  applyTheme();
});

applyTheme();

const readPreference = (key: string): boolean | null => {
  try {
    const value = localStorage.getItem(key);
    return value === null ? null : value === "true";
  } catch {
    return null;
  }
};

const writePreference = (key: string, value: boolean) => {
  try { localStorage.setItem(key, String(value)); } catch { /* Storage can be unavailable. */ }
};

let calm = readPreference("portfolio-calm") ?? reduceMotion.matches;
let customCursor = readPreference("portfolio-cursor") ?? true;

const calmSwitch = document.querySelector<HTMLButtonElement>("#calm-switch");
const cursorSwitch = document.querySelector<HTMLButtonElement>("#cursor-switch");
const cursorDot = document.querySelector<HTMLElement>("#cursor-dot");

const applyPreferences = () => {
  body.classList.toggle("calm", calm);
  body.classList.toggle("motion", !calm);
  body.classList.toggle("cursor-enabled", customCursor && !calm && finePointer.matches);
  calmSwitch?.setAttribute("aria-checked", String(calm));
  cursorSwitch?.setAttribute("aria-checked", String(customCursor));
  document.dispatchEvent(new CustomEvent("portfolio:preferences", { detail: { calm, customCursor } }));
};

calmSwitch?.addEventListener("click", () => {
  calm = !calm;
  writePreference("portfolio-calm", calm);
  applyPreferences();
});

cursorSwitch?.addEventListener("click", () => {
  customCursor = !customCursor;
  writePreference("portfolio-cursor", customCursor);
  applyPreferences();
});

applyPreferences();

window.addEventListener("pointermove", (event) => {
  root.style.setProperty("--mouse-x", `${event.clientX}px`);
  root.style.setProperty("--mouse-y", `${event.clientY}px`);
  if (!cursorDot || !customCursor || calm || !finePointer.matches) return;
  cursorDot.style.visibility = event.target instanceof Element && event.target.closest(".faya, .faya-side") ? "hidden" : "";
  cursorDot.style.transform = `translate(${event.clientX}px,${event.clientY}px)`;
  const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-project-card]") : null;
  cursorDot.classList.toggle("big", Boolean(target));
  if (target) {
    cursorDot.style.setProperty(
      "--dot-color",
      getComputedStyle(target).getPropertyValue("--ac"),
    );
  }
});

const reveal = document.querySelectorAll<HTMLElement>(".reveal");
if (calm || reduceMotion.matches || !("IntersectionObserver" in window)) {
  reveal.forEach((element) => element.classList.add("in"));
} else {
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      observer.unobserve(entry.target);
    }
  }), { threshold: .1 });
  reveal.forEach((element) => observer.observe(element));
}

export const isCalm = () => calm;

// Case studies can also be inserted by the home page panel.
const viewer = document.querySelector<HTMLDialogElement>("#demo-viewer");
if (viewer) {
  const image = viewer.querySelector("img")!;
  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element) || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest<HTMLAnchorElement>("a[data-demo-shot]");
    if (!link) return;
    event.preventDefault();
    link.focus({ preventScroll: true });
    viewer.querySelector("#demo-title")!.textContent = `${link.dataset.demoShot} · Demo data`;
    image.src = link.href;
    image.alt = link.querySelector("img")?.alt ?? "";
    viewer.showModal();
  });
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
}

// The case study can also be mounted and removed inside the work panel.
customElements.define("tidal-ocean", class extends HTMLElement {
  cleanup?: () => void;

  async connectedCallback() {
    const { mountOcean } = await import("./tidal-ocean");
    if (this.isConnected && !this.cleanup) this.cleanup = mountOcean(this);
  }

  disconnectedCallback() {
    this.cleanup?.();
    this.cleanup = undefined;
  }
});
