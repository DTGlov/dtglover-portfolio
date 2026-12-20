import { initCaseWall } from "./faya-casewall";
import {
  defaultCaseIndex,
  parseFilmHash,
  progressThumb,
  rovingIndex,
} from "./faya-board-math";

export function initCaseBoard() {
  const board = document.querySelector<HTMLElement>("[data-case-board]");
  if (!board) return;
  const rail = board.querySelector<HTMLElement>(".faya-case-rail")!;
  const panels = Array.from(
    board.querySelectorAll<HTMLElement>("[data-case-panel]"),
  );
  const tabs = Array.from(
    rail.querySelectorAll<HTMLButtonElement>("[role=tab]"),
  );
  if (!tabs.length) return;
  const keys = panels.map((panel) => panel.dataset.casePanel!);
  const prev = board.querySelector<HTMLButtonElement>("[data-rail-prev]")!;
  const next = board.querySelector<HTMLButtonElement>("[data-rail-next]")!;
  const thumb = board.querySelector<HTMLElement>("[data-rail-thumb]")!;
  const counter = board.querySelector<HTMLElement>("[data-case-counter]")!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const wide = matchMedia("(min-width: 1100px)");
  const fine = matchMedia("(pointer: fine)");
  const calm = () =>
    reduced.matches || document.body.classList.contains("calm");
  let selected = -1,
    explicit = false,
    expanded = false,
    interacted = false;
  let frame = 0,
    nudgeFrame = 0,
    nudging = false;
  let animations: Animation[] = [];
  const full = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";
  const cancelSwap = () => {
    animations.forEach((animation) => animation.cancel());
    animations = [];
    panels.forEach((panel) => panel.classList.remove("is-outgoing"));
  };
  const stopNudge = () => {
    cancelAnimationFrame(nudgeFrame);
    nudgeFrame = 0;
    nudging = false;
    rail.classList.remove("is-nudging");
  };
  const userIntent = () => {
    interacted = true;
    stopNudge();
  };
  const syncRail = () => {
    frame = 0;
    // Read all geometry before writes; scroll work is batched into one frame.
    const { scrollLeft, scrollWidth, clientWidth } = rail;
    const overflow = !expanded && scrollWidth > clientWidth + 2;
    const start = overflow && scrollLeft > 2;
    const end = overflow && scrollLeft < scrollWidth - clientWidth - 2;
    const progress = progressThumb(scrollLeft, scrollWidth, clientWidth);
    board.dataset.overflow = String(overflow);
    board.dataset.moreStart = String(start);
    board.dataset.moreEnd = String(end);
    prev.tabIndex = start ? 0 : -1;
    next.tabIndex = end ? 0 : -1;
    prev.setAttribute("aria-hidden", String(!start));
    next.setAttribute("aria-hidden", String(!end));
    // If an arrow disappears under keyboard focus, keep focus on the active tab.
    if (
      (!start && document.activeElement === prev) ||
      (!end && document.activeElement === next)
    )
      tabs[selected]?.focus({ preventScroll: true });
    thumb.style.width = `${progress.size * 100}%`;
    thumb.style.transform = `translateX(${progress.size ? (progress.start / progress.size) * 100 : 0}%)`;
  };
  const scheduleRail = () => {
    if (!frame) frame = requestAnimationFrame(syncRail);
  };
  const center = (index: number, instant = false) => {
    if (expanded || wide.matches) return;
    const tab = tabs[index];
    rail.scrollTo({
      left: tab.offsetLeft - (rail.clientWidth - tab.offsetWidth) / 2,
      behavior: instant || calm() ? "instant" : "smooth",
    });
  };
  const choose = (
    index: number,
    updateHash = false,
    animate = true,
    scroll = true,
  ) => {
    if (index < 0 || index >= tabs.length) return;
    stopNudge();
    const previous = selected;
    cancelSwap();
    selected = index;
    panels.forEach((panel, i) => {
      const active = i === index;
      panel.classList.toggle("is-selected", active);
      panel.inert = !active;
      panel.setAttribute("aria-hidden", String(!active));
      tabs[i].setAttribute("aria-selected", String(active));
      tabs[i].tabIndex = active ? 0 : -1;
    });
    document.querySelectorAll<HTMLElement>("[data-shorts]").forEach((group) => {
      group.hidden = group.dataset.shorts !== keys[index];
    });
    counter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(tabs.length).padStart(2, "0")}`;
    if (updateHash)
      history.replaceState(
        null,
        "",
        `#film-${encodeURIComponent(keys[index])}`,
      );
    if (animate && !calm() && previous >= 0 && previous !== index) {
      const outgoing = panels[previous],
        incoming = panels[index];
      outgoing.classList.add("is-outgoing");
      const cut = outgoing.animate(
        [
          { clipPath: full },
          { clipPath: "polygon(0% 0%, 0% 0%, -20% 100%, 0% 100%)" },
        ],
        { duration: 320, easing: "ease-in-out", fill: "both" },
      );
      const wipe = incoming.animate(
        [
          { clipPath: "polygon(120% 0%, 100% 0%, 100% 100%, 100% 100%)" },
          { clipPath: full },
        ],
        {
          delay: 220,
          duration: 420,
          easing: "cubic-bezier(.7,0,.2,1)",
          fill: "both",
        },
      );
      animations.push(cut, wipe);
      cut.onfinish = () => {
        outgoing.classList.remove("is-outgoing");
      };
      const stamp = incoming.querySelector<HTMLElement>(
        ".faya-status, .faya-release-slot .faya-action",
      );
      if (stamp && (!wide.matches || fine.matches))
        animations.push(
          stamp.animate(
            [
              {
                transform: wide.matches
                  ? "scale(2.2) rotate(-3deg)"
                  : "scale(1.8) rotate(-7deg)",
                opacity: 0,
              },
              { transform: "scale(1) rotate(0deg)", opacity: 1 },
            ],
            {
              delay: 640,
              duration: wide.matches ? 450 : 350,
              easing: wide.matches
                ? "cubic-bezier(.2,1.5,.4,1)"
                : "cubic-bezier(.2,.8,.2,1)",
              fill: "backwards",
            },
          ),
        );
    }
    wall.sync(index, animate || previous < 0);
    if (scroll) center(index, !animate);
    scheduleRail();
    document.dispatchEvent(new Event("faya:selection"));
  };
  const wall = initCaseWall({
    root: board,
    wide,
    calm,
    select: (index) => {
      explicit = true;
      userIntent();
      choose(index, true);
    },
  });
  const defaultIndex = () =>
    defaultCaseIndex(
      panels.map((panel, index) => ({
        key: keys[index],
        publishAt: panel.dataset.publishAt,
        released: !!panel.querySelector(".faya-release-slot a"),
      })),
    );
  const syncReleases = () => {
    panels.forEach((panel, index) => {
      const status = panel.querySelector(".faya-release-slot a")
        ? "Watch now"
        : "Coming soon";
      tabs[index].querySelector(".faya-case-status")!.textContent = status;
      wall.cards[index].querySelector(".faya-case-status")!.textContent =
        status;
      wall.cards[index].querySelector("[data-wall-status]")!.textContent =
        status === "Watch now" ? "ON FILE" : "PENDING";
    });
    if (!explicit && defaultIndex() !== selected)
      choose(defaultIndex(), false, false);
  };
  panels.forEach((panel, index) => {
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute(
      "aria-labelledby",
      (wide.matches ? wall.cards : tabs)[index].id,
    );
    panel.tabIndex = 0;
  });
  board.classList.add("board-ready");
  const hashKey = parseFilmHash(location.hash, keys);
  explicit = hashKey !== null;
  choose(hashKey ? keys.indexOf(hashKey) : defaultIndex(), false, false, false);
  syncReleases();
  // Keep the first overflow cue visible for the usual first case; center deep links.
  if (selected > 0) center(selected, true);
  window.addEventListener("hashchange", () => {
    const key = parseFilmHash(location.hash, keys);
    if (key) {
      explicit = true;
      choose(keys.indexOf(key));
    }
  });
  document.addEventListener("faya:releases", syncReleases);
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      explicit = true;
      userIntent();
      choose(index, true);
    });
    tab.addEventListener("keydown", (event) => {
      if (
        !["ArrowLeft", "ArrowRight", "Home", "End", "Enter", " "].includes(
          event.key,
        )
      )
        return;
      event.preventDefault();
      userIntent();
      explicit = true;
      const ordered = Array.from(
        rail.querySelectorAll<HTMLButtonElement>("[role=tab]"),
      );
      const target =
        ordered[rovingIndex(ordered.indexOf(tab), tabs.length, event.key)];
      choose(tabs.indexOf(target), true);
      target.focus({ preventScroll: true });
    });
  });
  [prev, next].forEach((button, index) =>
    button.addEventListener("click", () => {
      userIntent();
      const step =
        tabs[0].offsetWidth + parseFloat(getComputedStyle(rail).columnGap);
      rail.scrollBy({
        left: step * 2 * (index ? 1 : -1),
        behavior: calm() ? "instant" : "smooth",
      });
    }),
  );
  rail.addEventListener(
    "scroll",
    () => {
      if (!nudging) {
        interacted = true;
        board.dataset.scrolled = "true";
      }
      scheduleRail();
    },
    { passive: true },
  );
  rail.addEventListener("wheel", userIntent, { passive: true });
  rail.addEventListener("pointerdown", userIntent, { passive: true });
  let drag: { x: number; y: number; left: number; id: number } | undefined;
  let dragged = false;
  rail.addEventListener("pointerdown", (event) => {
    dragged = false;
    if (
      event.pointerType !== "mouse" ||
      !fine.matches ||
      event.button !== 0 ||
      expanded
    )
      return;
    drag = {
      x: event.clientX,
      y: event.clientY,
      left: rail.scrollLeft,
      id: event.pointerId,
    };
  });
  rail.addEventListener("pointermove", (event) => {
    if (!drag) return;
    const dx = event.clientX - drag.x,
      dy = event.clientY - drag.y;
    if (!dragged && Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 6) {
      drag = undefined;
      return;
    }
    if (!dragged && Math.abs(dx) < 6) return;
    dragged = true;
    rail.setPointerCapture(event.pointerId);
    rail.classList.add("is-dragging");
    rail.scrollLeft = drag.left - dx;
    event.preventDefault();
  });
  const endDrag = () => {
    if (drag && rail.hasPointerCapture(drag.id))
      rail.releasePointerCapture(drag.id);
    drag = undefined;
    rail.classList.remove("is-dragging");
  };
  rail.addEventListener("pointerup", endDrag);
  rail.addEventListener("pointercancel", endDrag);
  rail.addEventListener("lostpointercapture", endDrag);
  rail.addEventListener("pointerleave", () => {
    if (!dragged) drag = undefined;
  });
  rail.addEventListener("dragstart", (event) => event.preventDefault());
  rail.addEventListener(
    "click",
    (event) => {
      if (dragged) {
        event.preventDefault();
        event.stopImmediatePropagation();
        dragged = false;
      }
    },
    true,
  );
  const archive = board.querySelector<HTMLButtonElement>("[data-case-archive]");
  archive?.addEventListener("click", () => {
    userIntent();
    cancelSwap();
    expanded = !expanded;
    board.classList.toggle("archive-open", expanded);
    archive.setAttribute("aria-expanded", String(expanded));
    archive.textContent = expanded
      ? "Back to the case rail"
      : `Show all ${tabs.length} cases`;
    const order = expanded ? [...tabs].reverse() : tabs;
    rail.append(...order);
    if (expanded && !calm())
      order.forEach((tab, index) =>
        animations.push(
          tab.animate(
            [
              { transform: "translateY(12px)", opacity: 0 },
              { transform: "none", opacity: 1 },
            ],
            { duration: 260, delay: index * 40, fill: "backwards" },
          ),
        ),
      );
    if (!expanded) center(selected, true);
    scheduleRail();
  });
  const preferences = () => {
    cancelSwap();
    stopNudge();
    board.classList.toggle("board-calm", calm());
  };
  document.addEventListener("portfolio:preferences", preferences);
  reduced.addEventListener("change", preferences);
  preferences();
  new ResizeObserver(scheduleRail).observe(rail);
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.intersectionRatio >= 0.6)) return;
        observer.unobserve(rail);
        if (
          calm() ||
          interacted ||
          expanded ||
          rail.scrollWidth <= rail.clientWidth + 2
        )
          return;
        const origin = rail.scrollLeft,
          distance = Math.min(56, rail.scrollWidth - rail.clientWidth - origin);
        const start = performance.now();
        nudging = true;
        rail.classList.add("is-nudging");
        const nudge = (now: number) => {
          const t = Math.min(1, (now - start) / 700);
          rail.scrollLeft = origin + Math.sin(Math.PI * t) ** 2 * distance;
          if (t < 1) nudgeFrame = requestAnimationFrame(nudge);
          else nudgeFrame = requestAnimationFrame(stopNudge);
        };
        nudgeFrame = requestAnimationFrame(nudge);
      },
      { threshold: 0.6 },
    );
    observer.observe(rail);
  }
  wide.addEventListener("change", () => {
    const focusedPicker =
      [
        ...tabs,
        ...wall.cards,
        prev,
        next,
        ...(archive ? [archive] : []),
      ].includes(document.activeElement as HTMLButtonElement) ||
      !!(document.activeElement as Element | null)?.closest(
        "[data-wall-switch]",
      );
    cancelSwap();
    stopNudge();
    wall.settle();
    panels.forEach((panel, i) =>
      panel.setAttribute(
        "aria-labelledby",
        (wide.matches ? wall.cards : tabs)[i].id,
      ),
    );
    if (focusedPicker)
      (wide.matches ? wall.cards : tabs)[selected]?.focus({
        preventScroll: true,
      });
    if (!wide.matches) center(selected, true);
    scheduleRail();
  });
  syncRail();
}
