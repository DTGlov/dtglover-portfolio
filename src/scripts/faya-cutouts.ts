import { cutoutPolygon, followCutout, pagePoint } from "./faya-cutout-math";

const page = document.querySelector<HTMLElement>("[data-comic-spread]");
if (page) {
  const layer = page.querySelector<HTMLElement>(".faya-comic")!;
  const hero = page.querySelector<HTMLElement>(".faya-opening")!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const touch = matchMedia("(hover: none)");
  const calm = () =>
    reduced.matches || document.body.classList.contains("calm");
  const excluded =
    "a, button, [role=button], summary, input, select, textarea, label, .faya-film-cover, .faya-shorts li, .faya-board, .faya-opening, .faya-scene";
  const blocked = (target: Element | null) => !!target?.closest(excluded);
  let pointerKnown = false;
  let hover = false,
    focus = false,
    tapped = false,
    suppressed = false;
  let clientX = 0,
    clientY = 0,
    x = 0,
    y = 0,
    tx = 0,
    ty = 0;
  let width = 0,
    height = 0,
    tilt = 0,
    frame = 0,
    timer = 0;
  let stillSince = 0,
    lastMove = 0,
    hinted = false;
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };
  const full = () => focus || tapped || (calm() && hover && !suppressed);
  const following = () =>
    hover && !suppressed && !full() && !calm() && !document.hidden;
  const paint = () => {
    layer.style.setProperty("--mx", `${x}px`);
    layer.style.setProperty("--my", `${y}px`);
    layer.style.setProperty("--cut", cutoutPolygon(0, tilt));
  };
  const animate = (now: number) => {
    frame = 0;
    if (!following()) return;
    x = followCutout(x, tx, width);
    y = followCutout(y, ty, height);
    tilt *= 0.82;
    paint();
    page.classList.toggle("comic-dwell", now - stillSince >= 1200);
    // Finish dwell and settling, then sleep until pointer/scroll input resumes.
    if (
      now - stillSince < 1550 ||
      Math.hypot(x - tx, y - ty) > 0.1 ||
      Math.abs(tilt) > 0.01
    )
      frame = requestAnimationFrame(animate);
  };
  const start = () => {
    if (!frame && following()) frame = requestAnimationFrame(animate);
  };
  const sync = () => {
    page.classList.toggle("comic-calm", calm());
    page.classList.toggle("comic-open", following());
    page.classList.toggle("comic-full", full() && !document.hidden);
    if (full()) page.classList.add("comic-unmasked");
    else if (following()) page.classList.remove("comic-unmasked");
    if (!following()) {
      stop();
      page.classList.remove("comic-dwell");
    }
    start();
  };
  const position = () => {
    const bounds = page.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    const point = pagePoint(
      clientX,
      clientY,
      scrollY,
      bounds.left,
      bounds.top + scrollY,
    );
    tx = point.x;
    ty = point.y;
    const target = document.elementFromPoint(clientX, clientY);
    hover = !!target && page.contains(target);
    suppressed = blocked(target);
  };
  const revealTemporarily = (duration: number) => {
    clearTimeout(timer);
    tapped = true;
    sync();
    timer = window.setTimeout(() => {
      tapped = false;
      sync();
    }, duration);
  };
  // Observe fixed-height slots, not their inert template contents.
  const nearby = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const template = entry.target.querySelector("template");
        template?.replaceWith(template.content.cloneNode(true));
        // The layer is clipped to the cursor window, so native lazy-loading would
        // never see these plates as visible: load them once their slot is near.
        entry.target
          .querySelectorAll("img")
          .forEach((img) => (img.loading = "eager"));
        nearby.unobserve(entry.target);
      }
    },
    { rootMargin: "300px" },
  );
  page
    .querySelectorAll("[data-comic-page]")
    .forEach((slot) => nearby.observe(slot));
  // Match the spread to the live page height, including the expanded archive.
  const slots = Array.from(
    page.querySelectorAll<HTMLElement>("[data-comic-page]"),
  );
  const sizeSpread = () => {
    // Stretch the existing slots for taller pages; never clone beyond the markup cap.
    const count = Math.min(
      slots.length,
      Math.max(1, Math.ceil(page.getBoundingClientRect().height / 1000)),
    );
    slots.forEach((slot, index) => {
      slot.hidden = index >= count;
    });
    layer.style.setProperty("--comic-pages", String(count));
  };
  sizeSpread();
  page.classList.add("comic-ready");
  const pointer = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    const wasHover = hover,
      oldX = tx,
      oldY = ty,
      now = performance.now();
    pointerKnown = true;
    clientX = event.clientX;
    clientY = event.clientY;
    position();
    if (!wasHover) {
      x = tx;
      y = ty;
      stillSince = now;
      paint();
    }
    const distance = Math.hypot(tx - oldX, ty - oldY);
    if (distance > 2) {
      stillSince = now;
      tilt = Math.max(
        -6,
        Math.min(6, ((tx - oldX) / Math.max(1, now - lastMove)) * 5),
      );
      page.classList.remove("comic-dwell");
    }
    lastMove = now;
    sync();
  };
  page.addEventListener("pointerenter", pointer);
  document.addEventListener("pointermove", pointer);
  page.addEventListener("pointerleave", () => {
    hover = false;
    sync();
  });
  document.documentElement.addEventListener("pointerleave", () => {
    hover = false;
    pointerKnown = false;
    sync();
  });
  const updateFocus = () => {
    focus = !!page.querySelector(":focus-visible");
    sync();
  };
  page.addEventListener("focusin", updateFocus);
  page.addEventListener("focusout", () => queueMicrotask(updateFocus));
  document.addEventListener("keydown", () => queueMicrotask(updateFocus));
  let down: { x: number; y: number; scroll: number; id: number } | undefined;
  page.addEventListener("pointerdown", (event) => {
    down = undefined;
    if (event.pointerType === "touch") {
      hover = false;
      pointerKnown = false;
      sync();
    }
    if (event.pointerType !== "touch" || blocked(event.target as Element))
      return;
    down = {
      x: event.clientX,
      y: event.clientY,
      scroll: scrollY,
      id: event.pointerId,
    };
  });
  page.addEventListener("pointercancel", () => {
    down = undefined;
  });
  page.addEventListener("pointermove", (event) => {
    if (down && Math.hypot(event.clientX - down.x, event.clientY - down.y) > 10)
      down = undefined;
  });
  page.addEventListener("pointerup", (event) => {
    const origin = down;
    down = undefined;
    if (
      !origin ||
      event.pointerId !== origin.id ||
      origin.scroll !== scrollY ||
      blocked(event.target as Element) ||
      Math.hypot(event.clientX - origin.x, event.clientY - origin.y) > 10
    )
      return;
    if (calm()) {
      clearTimeout(timer);
      tapped = !tapped;
      sync();
    } else revealTemporarily(3000);
  });
  window.addEventListener(
    "scroll",
    () => {
      down = undefined;
      if (pointerKnown) {
        position();
        stillSince = performance.now();
        // Scroll moves the page under a stationary cursor; keep its aperture aligned.
        x = tx;
        y = ty;
        paint();
        sync();
      }
      if (!hinted && touch.matches && hero.getBoundingClientRect().bottom < 0) {
        hinted = true;
        if (
          !calm() &&
          !document.hidden &&
          page.getBoundingClientRect().bottom > 0
        )
          revealTemporarily(2500);
      }
    },
    { passive: true },
  );
  const resize = new ResizeObserver(() => {
    sizeSpread();
    if (hover) {
      position();
      sync();
    }
  });
  resize.observe(page);
  const preferences = () => {
    stop();
    clearTimeout(timer);
    tapped = false;
    tilt = 0;
    stillSince = performance.now();
    sync();
  };
  document.addEventListener("portfolio:preferences", preferences);
  reduced.addEventListener("change", preferences);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      hover = false;
      pointerKnown = false;
      tapped = false;
      clearTimeout(timer);
    }
    sync();
  });
  sync();
}
