const $ = <T extends Element>(selector: string, scope: ParentNode = document) =>
  scope.querySelector<T>(selector);
const $$ = <T extends Element>(
  selector: string,
  scope: ParentNode = document,
) => [...scope.querySelectorAll<T>(selector)];
const body = document.body;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
const prefersReduce = matchMedia("(prefers-reduced-motion: reduce)");
const calm = () =>
  body.classList.contains("calm") ||
  (prefersReduce.matches && !body.classList.contains("motion"));

const rows = $$<HTMLAnchorElement>("#list .row");
const stages = $$<HTMLAnchorElement>(".stage");
const cards = $$<HTMLAnchorElement>("[data-project-card]");
const preview = $<HTMLElement>(".preview")!;
const selected = () => stages.findIndex((stage) => !stage.hidden);
const visible = () => rows.map((_, i) => i).filter((i) => !rows[i].hidden);
function select(i: number) {
  stages.forEach((stage, n) => {
    stage.hidden = n !== i;
    rows[n].setAttribute("aria-current", String(n === i));
  });
  const active = visible();
  $("#count")!.textContent =
    `Selected work / ${active.indexOf(i) + 1} of ${active.length}`;
  body.style.setProperty(
    "--wash",
    stages[i].style.getPropertyValue("--c").trim() + "61",
  );
}
function move(delta: number) {
  const active = visible();
  select(
    active[
      (active.indexOf(selected()) + delta + active.length) % active.length
    ],
  );
}
function controls(selector: string, update: (i: number) => void) {
  const buttons = $$<HTMLButtonElement>(selector);
  buttons.forEach((button, i) =>
    button.addEventListener("click", () => {
      buttons.forEach((b) =>
        b.setAttribute("aria-pressed", String(b === button)),
      );
      update(i);
    }),
  );
}
controls(".tabs button", (i) => {
  const group = $$(".tabs button")[i].textContent?.trim();
  rows.forEach((row) => (row.hidden = i !== 0 && row.dataset.group !== group));
  select(rows[selected()].hidden ? visible()[0] : selected());
});
controls(".steps button", (i) =>
  $$<HTMLElement>("#story article").forEach(
    (step, n) => (step.hidden = n !== i),
  ),
);
$$(".arrow").forEach((button, i) =>
  button.addEventListener("click", () => move(i ? 1 : -1)),
);
rows.forEach((row, i) => {
  row.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse" && innerWidth > 850) select(i);
  });
  row.addEventListener("focus", () => {
    if (row.matches(":focus-visible")) select(i);
  });
  row.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    if (selected() !== i) {
      e.preventDefault();
      select(i);
      preview.scrollIntoView({ block: "nearest" });
    }
  });
});
document.addEventListener("keydown", (e) => {
  if (
    !(e.target instanceof Element) ||
    !e.target.closest(".desk,.arrows") ||
    e.altKey ||
    e.metaKey
  )
    return;
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    e.preventDefault();
    move(e.key === "ArrowRight" ? 1 : -1);
    stages[selected()].focus({ preventScroll: true });
  }
});
let start: Touch | undefined;
preview.addEventListener(
  "touchstart",
  (e) => {
    start = e.touches[0];
  },
  { passive: true },
);
preview.addEventListener(
  "touchend",
  (e) => {
    if (!start) return;
    const dx = start.clientX - e.changedTouches[0].clientX;
    if (
      Math.abs(dx) > 60 &&
      Math.abs(dx) > Math.abs(start.clientY - e.changedTouches[0].clientY)
    ) {
      if (e.cancelable) e.preventDefault();
      move(Math.sign(dx));
    }
    start = undefined;
  },
  { passive: false },
);
$$<HTMLElement>(".art,.portrait").forEach((el) => {
  el.addEventListener("pointermove", (e) => {
    if (calm() || prefersReduce.matches || !finePointer.matches) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty(
      "--x",
      ((e.clientX - r.left) / r.width - 0.5) * 24 + "px",
    );
    el.style.setProperty(
      "--y",
      ((e.clientY - r.top) / r.height - 0.5) * 18 + "px",
    );
  });
});
const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Accra",
  hour: "2-digit",
  minute: "2-digit",
});
function tick() {
  $(".portrait time")!.textContent = clock.format(new Date()) + " GMT";
}
tick();
window.setInterval(tick, 15000);

const panel = $("#project-panel") as HTMLElement | null;
const panelScroll = panel
  ? ($(".panel-scroll", panel) as HTMLElement | null)
  : null;
const closeButton = panel
  ? ($(".panel-close", panel) as HTMLButtonElement | null)
  : null;
let activeCard: HTMLAnchorElement | null = null;
let pushed = false;

const focusable = () =>
  panel
    ? $$<HTMLElement>(
        'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])',
        panel,
      ).filter((element) => element.offsetParent !== null)
    : [];
const trapFocus = (event: KeyboardEvent) => {
  if (
    !panel?.classList.contains("open") ||
    document.querySelector("#demo-viewer[open]")
  )
    return;
  if (event.key === "Escape") {
    event.preventDefault();
    requestClose();
    return;
  }
  if (event.key !== "Tab") return;
  const items = focusable();
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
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
  Object.assign(panel.style, {
    top: `${rect.top}px`,
    left: `${rect.left}px`,
    width: `${rect.width}px`,
    height: `${rect.height}px`,
  });
  window.setTimeout(finishClose, calm() ? 0 : 560);
};
const requestClose = () => {
  if (pushed) history.back();
  else collapsePanel();
};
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
  if (!caseStudy) {
    location.href = card.href;
    return;
  }
  activeCard = card;
  const rect = card.getBoundingClientRect();
  const styles = getComputedStyle(card);
  panel.style.setProperty("--panel-bg", styles.getPropertyValue("--bgc"));
  panel.style.setProperty("--panel-ink", styles.getPropertyValue("--ic"));
  Object.assign(panel.style, {
    top: `${rect.top}px`,
    left: `${rect.left}px`,
    width: `${rect.width}px`,
    height: `${rect.height}px`,
  });
  panel.setAttribute(
    "aria-label",
    caseStudy.querySelector("h1")?.textContent?.trim() || "Project case study",
  );
  panelScroll.replaceChildren(caseStudy);
  panelScroll.scrollTop = 0;
  panel.classList.add("open");
  panel.setAttribute("aria-hidden", "false");
  body.classList.add("scroll-locked");
  panel.getBoundingClientRect();
  requestAnimationFrame(() => panel.classList.add("full"));
  history.pushState({ portfolioPanel: true }, "", card.href);
  pushed = true;
  window.setTimeout(
    () => closeButton?.focus({ preventScroll: true }),
    calm() ? 0 : 600,
  );
};

cards.forEach((card) =>
  card.addEventListener("click", (event) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      calm()
    )
      return;
    event.preventDefault();
    void openPanel(card);
  }),
);

window.addEventListener("popstate", () => {
  if (panel?.classList.contains("open")) {
    pushed = false;
    collapsePanel();
  }
});
