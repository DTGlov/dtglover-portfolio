const $ = <T extends Element>(selector: string, scope: ParentNode = document) => scope.querySelector<T>(selector);
const $$ = <T extends Element>(selector: string, scope: ParentNode = document) => [...scope.querySelectorAll<T>(selector)];
const body = document.body;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
const prefersReduce = matchMedia("(prefers-reduced-motion: reduce)");
const calm = () => body.classList.contains("calm") || (prefersReduce.matches && !body.classList.contains("motion"));

const phones = $("#hero-phones");
const avatar = $("#avatar-parallax");
window.addEventListener("pointermove", (event) => {
  if (calm() || !finePointer.matches) return;
  if (phones) {
    const rect = phones.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    $$(".phone", phones).forEach((phone) => {
      const element = phone as HTMLElement;
      const depth = Number(element.dataset.depth ?? 0);
      const rotation = getComputedStyle(element).getPropertyValue("--rotation");
      element.style.transform = `rotate(${rotation}) translate(${x * depth}px,${y * depth}px) rotateY(${x * 14}deg) rotateX(${-y * 10}deg)`;
    });
  }
  if (avatar) {
    const rect = avatar.getBoundingClientRect();
    if (Math.abs(event.clientY - rect.top) < 700) (avatar as HTMLElement).style.transform = `translate(${((event.clientX - rect.left - rect.width / 2) / rect.width) * 14}px,${((event.clientY - rect.top) / 700) * 8}px)`;
  }
});

const cards = $$<HTMLAnchorElement>("[data-project-card]");
cards.forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    if (calm() || event.pointerType !== "mouse") return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    card.style.transform = `perspective(1200px) rotateY(${(x - .5) * 7}deg) rotateX(${(.5 - y) * 7}deg) translateY(-4px)`;
    card.style.setProperty("--glow-x", `${x * 100}%`);
    card.style.setProperty("--glow-y", `${y * 100}%`);
    const shots = $(".card-shots", card) as HTMLElement | null;
    if (shots) shots.style.transform = `translate(${(.5 - x) * 26}px,${(.5 - y) * 18}px)`;
    $$(".blob", card).forEach((blob, index) => ((blob as HTMLElement).style.transform = `translate(${(x - .5) * (index ? -40 : 50)}px,${(y - .5) * (index ? -30 : 40)}px)`));
  });
  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
    const shots = $(".card-shots", card) as HTMLElement | null;
    if (shots) shots.style.transform = "";
    $$(".blob", card).forEach((blob) => ((blob as HTMLElement).style.transform = ""));
  });
});

const toast = $("#hero-toast") as HTMLElement | null;
const toastItems = [
  ["#b8891a", "Sika", "Web app is live. iOS is in development."],
  ["#0e9f90", "Galen Pulse", "Runs entirely on your device."],
  ["#a8412f", "Tripmor", "Dates, never times."],
  ["#ffb339", "Faya Vault", "Overnight archiving on my Mac."],
];
let toastIndex = 0;
const showToast = () => {
  if (!toast || calm() || body.classList.contains("scroll-locked")) return;
  const [color, title, copy] = toastItems[toastIndex++ % toastItems.length];
  const icon = $("i", toast) as HTMLElement | null;
  if (icon) icon.style.background = color;
  const titleElement = $("strong", toast);
  const copyElement = $("span", toast);
  if (titleElement) titleElement.textContent = title;
  if (copyElement) copyElement.textContent = copy;
  toast.classList.add("on");
  window.setTimeout(() => toast.classList.remove("on"), 3400);
};
window.setTimeout(showToast, 2200);
window.setInterval(showToast, 9000);

const updateClock = () => {
  const now = new Date();
  const time = $("#clock-time");
  const date = $("#clock-date");
  const today = $("#today-date");
  if (time) time.textContent = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/ ?[AP]M/, "");
  if (date) date.textContent = now.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
  if (today) today.textContent = `${now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })} · Selected work`;
};
updateClock();
window.setInterval(updateClock, 20000);

const messages = $$<HTMLElement>("[data-message]");
const typing = $("#typing");
let chatRun = 0;
const playChat = () => {
  const run = ++chatRun;
  messages.forEach((message) => message.classList.remove("show"));
  let index = 0;
  const next = () => {
    if (run !== chatRun || index >= messages.length) { typing?.classList.remove("on"); return; }
    const message = messages[index++];
    message.after(typing!);
    typing?.classList.toggle("on", !calm());
    window.setTimeout(() => {
      if (run !== chatRun) return;
      typing?.classList.remove("on");
      message.classList.add("show");
      window.setTimeout(next, calm() ? 0 : 300);
    }, calm() ? 0 : (message.classList.contains("incoming") ? 650 : 1000));
  };
  next();
};
$("#replay-chat")?.addEventListener("click", playChat);
const chat = $("#process-chat");
if (chat && "IntersectionObserver" in window) new IntersectionObserver((entries, observer) => { if (entries[0]?.isIntersecting) { playChat(); observer.disconnect(); } }, { threshold: .4 }).observe(chat);
else playChat();
document.addEventListener("portfolio:preferences", () => { if (calm()) playChat(); });

const notifications = $("#notifications") as HTMLElement | null;
const toggleNotifications = () => {
  if (!notifications) return;
  const open = notifications.classList.toggle("open");
  notifications.setAttribute("aria-expanded", String(open));
};
notifications?.addEventListener("click", toggleNotifications);
notifications?.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); toggleNotifications(); } });

const panel = $("#project-panel") as HTMLElement | null;
const panelScroll = panel ? $(".panel-scroll", panel) as HTMLElement | null : null;
const closeButton = panel ? $(".panel-close", panel) as HTMLButtonElement | null : null;
let activeCard: HTMLAnchorElement | null = null;
let pushed = false;

const focusable = () => panel ? $$<HTMLElement>('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])', panel).filter((element) => element.offsetParent !== null) : [];
const trapFocus = (event: KeyboardEvent) => {
  if (!panel?.classList.contains("open") || document.querySelector("#demo-viewer[open]")) return;
  if (event.key === "Escape") { event.preventDefault(); requestClose(); return; }
  if (event.key !== "Tab") return;
  const items = focusable();
  if (!items.length) return;
  const first = items[0]; const last = items[items.length - 1];
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
};

const finishClose = () => {
  if (!panel || !activeCard) return;
  panel.classList.remove("open");
  panel.setAttribute("aria-hidden", "true");
  panelScroll?.replaceChildren();
  body.classList.remove("scroll-locked");
  activeCard.focus({ preventScroll: true });
  activeCard = null;
};
const collapsePanel = () => {
  if (!panel || !activeCard) return;
  const rect = activeCard.getBoundingClientRect();
  panel.classList.remove("full");
  Object.assign(panel.style, { top: `${rect.top}px`, left: `${rect.left}px`, width: `${rect.width}px`, height: `${rect.height}px` });
  window.setTimeout(finishClose, calm() ? 0 : 560);
};
const requestClose = () => { if (pushed) history.back(); else collapsePanel(); };
closeButton?.addEventListener("click", requestClose);
document.addEventListener("keydown", trapFocus);

const openPanel = async (card: HTMLAnchorElement) => {
  if (!panel || !panelScroll) return;
  let html: string;
  try {
    const response = await fetch(card.href);
    if (!response.ok) throw new Error(String(response.status));
    html = await response.text();
  } catch {
    location.href = card.href;
    return;
  }
  const documentCopy = new DOMParser().parseFromString(html, "text/html");
  const caseStudy = documentCopy.querySelector<HTMLElement>("#case-study");
  if (!caseStudy) { location.href = card.href; return; }
  activeCard = card;
  const rect = card.getBoundingClientRect();
  const styles = getComputedStyle(card);
  panel.style.setProperty("--panel-bg", styles.getPropertyValue("--bgc"));
  panel.style.setProperty("--panel-ink", styles.getPropertyValue("--ic"));
  Object.assign(panel.style, { top: `${rect.top}px`, left: `${rect.left}px`, width: `${rect.width}px`, height: `${rect.height}px` });
  panel.setAttribute("aria-label", caseStudy.querySelector("h1")?.textContent?.trim() || "Project case study");
  panelScroll.replaceChildren(caseStudy);
  panelScroll.scrollTop = 0;
  panel.classList.add("open");
  panel.setAttribute("aria-hidden", "false");
  body.classList.add("scroll-locked");
  panel.getBoundingClientRect();
  requestAnimationFrame(() => panel.classList.add("full"));
  history.pushState({ portfolioPanel: true }, "", card.href);
  pushed = true;
  window.setTimeout(() => closeButton?.focus({ preventScroll: true }), calm() ? 0 : 600);
};

cards.forEach((card) => card.addEventListener("click", (event) => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || calm()) return;
  event.preventDefault();
  void openPanel(card);
}));

window.addEventListener("popstate", () => {
  if (panel?.classList.contains("open")) { pushed = false; collapsePanel(); }
});
