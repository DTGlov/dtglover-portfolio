import { hashIndex, storyIndex } from "./faya-side-math";
import "./faya-side-releases";

const root = document.querySelector<HTMLElement>("[data-side-page]");
if (root) {
  const tabs = Array.from(
    root.querySelectorAll<HTMLAnchorElement>("[data-story-tab]"),
  );
  const panels = Array.from(
    root.querySelectorAll<HTMLElement>("[data-story-panel]"),
  );
  const strings = Array.from(
    root.querySelectorAll<HTMLElement>("[data-string]"),
  );
  const tablist = root.querySelector<HTMLElement>("[data-tablist]")!;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const calm = () => reduce.matches || document.body.classList.contains("calm");
  const ids = tabs.map((tab) => tab.dataset.storyTab!);
  let current = Math.max(0, hashIndex(location.hash, ids));
  tablist.setAttribute("role", "tablist");
  strings.forEach((string) => {
    string.setAttribute("role", "presentation");
    string
      .querySelectorAll("li")
      .forEach((li) => li.setAttribute("role", "presentation"));
  });
  const select = (index: number, focus = false, updateHash = false) => {
    current = index;
    tabs.forEach((tab, i) => {
      tab.setAttribute("aria-selected", String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
    const stringIndex = Math.floor(index / 10);
    strings.forEach((string, i) => {
      string.hidden = i !== stringIndex;
    });
    const status = root.querySelector("[data-string-status]");
    if (status)
      status.textContent = `String ${stringIndex + 1} of ${strings.length}`;
    if (focus) tabs[index].focus({ preventScroll: true });
    // Scroll only the rope horizontally; never scroll the document to the tab.
    const rope = strings[stringIndex];
    const tabBox = tabs[index].getBoundingClientRect();
    const ropeBox = rope.getBoundingClientRect();
    rope.scrollLeft +=
      tabBox.left - ropeBox.left - (rope.clientWidth - tabBox.width) / 2;
    if (updateHash) history.replaceState(null, "", `#story-${ids[index]}`);
  };
  tabs.forEach((tab, index) => {
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panels[index].id);
    panels[index].setAttribute("role", "tabpanel");
    panels[index].setAttribute("aria-labelledby", tab.id);
    panels[index].tabIndex = 0;
    tab.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey)
        return;
      event.preventDefault();
      select(index, false, true);
    });
    tab.addEventListener("keydown", (event) => {
      if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
        event.preventDefault();
        select(storyIndex(index, tabs.length, event.key), true, true);
      } else if (event.key === " ") {
        event.preventDefault();
        select(index, false, true);
      }
    });
  });
  root
    .querySelector<HTMLElement>("[data-string-controls]")
    ?.removeAttribute("hidden");
  for (const [selector, step] of [
    ["[data-string-prev]", -1],
    ["[data-string-next]", 1],
  ] as const) {
    root.querySelector(selector)?.addEventListener("click", () => {
      const next =
        (Math.floor(current / 10) + step + strings.length) % strings.length;
      select(next * 10, true, true);
    });
  }
  root.classList.add("enhanced");
  select(current);
  window.addEventListener("hashchange", () => {
    const index = hashIndex(location.hash, ids);
    if (index >= 0) select(index);
  });
  const stages = root.querySelectorAll<HTMLElement>(".stage");
  const reset = () =>
    stages.forEach((stage) => {
      stage.style.removeProperty("--dx");
      stage.style.removeProperty("--dy");
    });
  stages.forEach((stage) => {
    const lantern = (event: PointerEvent) => {
      const bounds = stage.getBoundingClientRect();
      const x = Math.max(
        0,
        Math.min(1, (event.clientX - bounds.left) / bounds.width),
      );
      const y = Math.max(
        0,
        Math.min(1, (event.clientY - bounds.top) / bounds.height),
      );
      stage.style.setProperty("--lx", `${x * 100}%`);
      stage.style.setProperty("--ly", `${y * 100}%`);
      stage.style.setProperty("--dx", String(calm() ? 0 : (x - 0.5) * 2));
      stage.style.setProperty("--dy", String(calm() ? 0 : (y - 0.5) * 2));
      stage.querySelectorAll<HTMLElement>(".eyes").forEach((eyes) => {
        const box = eyes.getBoundingClientRect();
        eyes.classList.toggle(
          "awake",
          Math.hypot(box.x - event.clientX, box.y - event.clientY) >
            bounds.width * 0.45,
        );
      });
    };
    stage.addEventListener("pointermove", lantern, { passive: true });
    stage.addEventListener("pointerdown", lantern, { passive: true });
  });
  reduce.addEventListener("change", reset);
  document.addEventListener("portfolio:preferences", reset);
}
