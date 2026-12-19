export {};
// Progressive enhancement only: the server supplies safe release states and artwork.
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const calm = () => reduce.matches || document.body.classList.contains("calm");
const clamp = (value: number) => Math.max(0, Math.min(1, value));

document.querySelectorAll<HTMLElement>(".faya-scene").forEach((scene) => {
  const art = scene.querySelector<HTMLElement>("[data-art]")!;
  const pins = scene.querySelectorAll<HTMLButtonElement>("[data-pin]");
  const caption = scene.querySelector<HTMLElement>(".faya-evidence-tag")!;
  let homeX = Number(scene.dataset.hotX);
  let homeY = Number(scene.dataset.hotY);
  let x = homeX,
    y = homeY,
    tx = x,
    ty = y;
  let pinned = false,
    hovering = false,
    focused = false,
    visible = false;
  let interacted = false,
    hinted = false,
    sweepStart = 0,
    frame = 0,
    last = 0;
  const renderState = () => {
    const open = pinned || hovering || focused || sweepStart > 0;
    scene.classList.toggle("is-open", open);
    scene.classList.toggle("is-static", calm());
    pins.forEach((button) =>
      button.setAttribute("aria-pressed", String(pinned)),
    );
    const text = (open ? scene.dataset.after : scene.dataset.before) ?? "";
    if (caption.textContent !== text) caption.textContent = text;
  };
  const paint = () => {
    art.style.setProperty("--rx", String(x));
    art.style.setProperty("--ry", String(y));
  };
  const animate = (time: number) => {
    frame = 0;
    if (!visible || document.hidden) return;
    if (sweepStart) {
      const progress = Math.min(1, (time - sweepStart) / 900);
      tx = 0.18 + progress * 0.64;
      if (progress === 1) {
        sweepStart = 0;
        tx = homeX;
        ty = homeY;
        renderState();
      }
    }
    const amount = calm()
      ? 1
      : 1 - Math.exp(-Math.min(time - (last || time - 16), 64) / 73);
    last = time;
    x += (tx - x) * amount;
    y += (ty - y) * amount;
    paint();
    if (sweepStart || Math.abs(tx - x) + Math.abs(ty - y) > 0.0005)
      frame = requestAnimationFrame(animate);
  };
  const start = () => {
    if (calm()) {
      x = tx;
      y = ty;
      paint();
      return;
    }
    if (!frame && visible && !document.hidden) {
      last = 0;
      frame = requestAnimationFrame(animate);
    }
  };
  const interact = () => {
    interacted = true;
    sweepStart = 0;
  };
  const reset = () => {
    interact();
    pinned = false;
    hovering = false;
    focused = false;
    tx = homeX;
    ty = homeY;
    renderState();
    start();
  };
  const toggle = () => {
    interact();
    pinned = !pinned;
    // A second tap really closes it, even if the button retains focus.
    if (!pinned) {
      hovering = false;
      focused = false;
      tx = homeX;
      ty = homeY;
    }
    renderState();
    start();
  };
  art.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" || pinned) return;
    interact();
    const bounds = art.getBoundingClientRect();
    tx = clamp((event.clientX - bounds.left) / bounds.width);
    ty = clamp((event.clientY - bounds.top) / bounds.height);
    // The port only opens around the container latch; the crane stays rigid.
    hovering =
      scene.dataset.scene !== "cyberattack" ||
      Math.hypot(tx - homeX, ty - homeY) < 0.23;
    renderState();
    start();
  });
  art.addEventListener("pointerleave", () => {
    hovering = false;
    if (!pinned) {
      tx = homeX;
      ty = homeY;
    }
    renderState();
    start();
  });
  art.addEventListener("click", (event) => {
    if (!(event.target instanceof Element) || event.target.closest("button"))
      return;
    toggle();
  });
  pins.forEach((button) => {
    button.addEventListener("click", toggle);
    button.addEventListener("focus", () => {
      if (!button.matches(":focus-visible")) return;
      interact();
      focused = true;
      tx = homeX;
      ty = homeY;
      renderState();
      start();
    });
    button.addEventListener("blur", () => {
      focused = false;
      renderState();
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") reset();
  });
  scene.addEventListener("faya:reset", reset);
  const preferenceChange = () => {
    sweepStart = 0;
    renderState();
    start();
  };
  document.addEventListener("portfolio:preferences", preferenceChange);
  reduce.addEventListener("change", preferenceChange);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(frame);
      frame = 0;
      sweepStart = 0;
      renderState();
    } else start();
  });
  paint();
  renderState();
  scene.classList.add("js");
  const reframe = () => {
    const base = art.querySelector<HTMLImageElement>(".faya-base img")!;
    const bounds = art.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const width = Number(base.getAttribute("width"));
    const height = Number(base.getAttribute("height"));
    const scale = Math.max(bounds.width / width, bounds.height / height);
    const position = parseFloat(getComputedStyle(base).objectPosition) / 100;
    homeX = clamp(
      (Number(scene.dataset.hotX) * width * scale -
        (width * scale - bounds.width) * position) /
        bounds.width,
    );
    homeY = clamp(
      (Number(scene.dataset.hotY) * height * scale -
        (height * scale - bounds.height) * 0.5) /
        bounds.height,
    );
    scene.style.setProperty("--hot-x", `${homeX * 100}%`);
    scene.style.setProperty("--hot-y", `${homeY * 100}%`);
    if (!hovering && !pinned) {
      x = tx = homeX;
      y = ty = homeY;
      paint();
    }
  };
  reframe();
  if ("ResizeObserver" in window) new ResizeObserver(reframe).observe(art);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        visible = entry.isIntersecting;
        if (!visible) {
          cancelAnimationFrame(frame);
          frame = 0;
          sweepStart = 0;
          renderState();
          return;
        }
        if (entry.intersectionRatio >= 0.6 && !hinted) {
          hinted = true;
          if (!calm() && !interacted) {
            sweepStart = performance.now();
            renderState();
          }
        }
        start();
      },
      { threshold: [0, 0.6] },
    ).observe(art);
  } else {
    visible = true;
  }
});

const select = (selector: string, key: string, attribute: string) => {
  document.querySelectorAll<HTMLElement>(selector).forEach((element) => {
    const active = element.dataset[attribute] === key;
    element.hidden = !active;
    if (!active)
      element
        .querySelector(".faya-scene")
        ?.dispatchEvent(new Event("faya:reset"));
  });
};
const wireSelection = (
  selector: string,
  panels: string,
  attribute: string,
  panelAttribute: string,
) => {
  const controls = document.querySelectorAll<HTMLAnchorElement>(selector);
  if (!controls.length) return;
  controls.forEach((control) =>
    control.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      event.preventDefault();
      const key = control.dataset[attribute]!;
      controls.forEach((other) => {
        if (other === control) other.setAttribute("aria-current", "true");
        else other.removeAttribute("aria-current");
      });
      select(panels, key, panelAttribute);
    }),
  );
  select(panels, controls[0].dataset[attribute]!, panelAttribute);
};
wireSelection(
  "[data-select-chapter]",
  "[data-chapter]",
  "selectChapter",
  "chapter",
);
wireSelection("[data-select-film]", "[data-shorts]", "selectFilm", "shorts");
document.querySelector(".faya-opening")?.classList.add("js");

// One timer for all timed releases. Re-arm long waits and refresh sleeping tabs.
const releases = Array.from(
  document.querySelectorAll<HTMLElement>("[data-release-at]"),
);
let releaseTimer: ReturnType<typeof setTimeout> | undefined;
const refreshReleases = () => {
  clearTimeout(releaseTimer);
  let next = Infinity;
  const now = Date.now();
  releases.forEach((element) => {
    if (!element.dataset.releaseAt) return;
    const at = Date.parse(element.dataset.releaseAt);
    if (!Number.isFinite(at)) return;
    if (at > now) {
      next = Math.min(next, at - now);
      return;
    }
    const link = document.createElement("a");
    link.href = element.dataset.watchUrl!; // Build-validated, opt-in autoRelease URLs only.
    link.className = "faya-action";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Watch on YouTube ↗";
    element.replaceChildren(link);
    // Keep the thumbnail and text Watch routes consistent after a timed flip.
    const film = element.closest(".faya-film");
    const cover =
      film?.querySelector(".faya-film-cover") ??
      element.closest(".faya-shorts li");
    const thumbnail = cover?.querySelector("img");
    if (thumbnail && !thumbnail.closest("a")) {
      const watchArt = document.createElement("a");
      watchArt.href = link.href;
      watchArt.target = link.target;
      watchArt.rel = link.rel;
      const title =
        film?.querySelector("h2")?.textContent ??
        cover?.querySelector("h3")?.textContent ??
        "this film";
      watchArt.setAttribute("aria-label", `Watch ${title.trim()} on YouTube`);
      thumbnail.replaceWith(watchArt);
      watchArt.append(thumbnail);
    }
    delete element.dataset.releaseAt;
    delete element.dataset.watchUrl;
  });
  if (Number.isFinite(next))
    releaseTimer = setTimeout(refreshReleases, Math.min(next, 2147483647));
};
refreshReleases();
document.addEventListener("visibilitychange", refreshReleases);
window.addEventListener("pageshow", refreshReleases);

// "Scroll the reel": a real button, shown only when the visible Shorts reel overflows.
const reelButton =
  document.querySelector<HTMLButtonElement>("[data-reel-scroll]");
if (reelButton) {
  const activeReel = () =>
    document.querySelector<HTMLElement>(
      ".faya-short-group:not([hidden]) .faya-shorts",
    );
  const atEnd = (reel: HTMLElement) =>
    reel.scrollLeft + reel.clientWidth >= reel.scrollWidth - 4;
  const syncReelButton = () => {
    const reel = activeReel();
    const overflows = !!reel && reel.scrollWidth > reel.clientWidth + 4;
    reelButton.hidden = !overflows;
    if (reel && overflows)
      reelButton.textContent = atEnd(reel)
        ? "← Back to start"
        : "Scroll the reel →";
  };
  reelButton.addEventListener("click", () => {
    const reel = activeReel();
    if (!reel) return;
    const calm =
      document.body.classList.contains("calm") ||
      matchMedia("(prefers-reduced-motion: reduce)").matches;
    const card = reel.querySelector("li")?.getBoundingClientRect().width ?? 180;
    reel.scrollTo({
      left: atEnd(reel) ? 0 : reel.scrollLeft + card * 2 + 48,
      behavior: calm ? "auto" : "smooth",
    });
  });
  document
    .querySelectorAll<HTMLElement>(".faya-shorts")
    .forEach((reel) =>
      reel.addEventListener("scroll", syncReelButton, { passive: true }),
    );
  document
    .querySelectorAll("[data-select-film]")
    .forEach((control) =>
      control.addEventListener("click", () => setTimeout(syncReelButton)),
    );
  window.addEventListener("resize", syncReelButton);
  syncReelButton();
}
