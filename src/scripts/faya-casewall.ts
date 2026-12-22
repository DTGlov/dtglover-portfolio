import {
  boardIndex,
  boardLabels,
  CASES_PER_BOARD,
  boardKeyStep,
  pixelPinPoint,
  lampCentre,
  cardHeight,
  CARD_WIDTH,
  CARD_SCALE,
} from "./faya-board-math";

export function initCaseWall(options: {
  root: HTMLElement;
  wide: MediaQueryList;
  calm: () => boolean;
  select: (index: number) => void;
}) {
  const { root, wide, calm, select } = options;
  const wall = root.querySelector<HTMLElement>("[data-case-wall]")!;
  const boards = Array.from(
    wall.querySelectorAll<HTMLElement>("[data-wall-board]"),
  );
  const cards = Array.from(
    wall.querySelectorAll<HTMLButtonElement>("[data-wall-case]"),
  );
  const switches = Array.from(
    wall.querySelectorAll<HTMLButtonElement>("[data-wall-switch]"),
  );
  const stage = wall.querySelector<HTMLElement>("[data-wall-stage]")!;
  let restoreAnchoring: (() => void) | undefined;
  let selected = -1,
    shown = -1,
    requested = -1,
    revision = 0;
  let animations: Animation[] = [];
  let focusPending = false;
  const cancel = () => {
    if (stage.getAnimations().length)
      stage.style.height = `${stage.getBoundingClientRect().height}px`;
    revision++;
    restoreAnchoring?.();
    restoreAnchoring = undefined;
    animations.forEach((a) => a.cancel());
    animations = [];
  };
  const animate = async (
    element: Element,
    frames: Keyframe[],
    timing: KeyframeAnimationOptions,
  ) => {
    const animation = element.animate(frames, timing);
    animations.push(animation);
    await animation.finished.catch(() => undefined);
  };
  const show = async (index: number, motion: boolean) => {
    cancel();
    requested = index;
    const token = revision;
    const destination = boards[index];
    if (!destination) return;
    const previous = boards[shown];
    if (motion && previous && shown !== index) {
      await animate(
        previous.querySelector(".faya-wall-string")!,
        [
          { opacity: 1, translate: "0 0" },
          { opacity: 0, translate: "0 7px" },
        ],
        { duration: 250, fill: "forwards" },
      );
      if (token !== revision) return;
      await Promise.all(
        Array.from(
          previous.querySelectorAll("[data-wall-case], .faya-wall-pin"),
        ).map((item, i) =>
          animate(
            item,
            [
              { translate: "0 0", opacity: 1 },
              { translate: "0 55px", opacity: 0 },
            ],
            {
              duration: 450,
              delay:
                (i % previous.querySelectorAll("[data-wall-case]").length) * 14,
              fill: "forwards",
              easing: "ease-in",
            },
          ),
        ),
      );
      if (token !== revision) return;
    }
    animations.forEach((a) => a.cancel());
    animations = [];
    if (previous !== destination && previous?.contains(document.activeElement))
      focusPending = true;
    wall
      .querySelectorAll<HTMLElement>("[data-wall-pin]")
      .forEach((pin) =>
        pin.classList.toggle(
          "is-selected",
          Number(pin.dataset.wallPin) === selected,
        ),
      );
    const oldHeight = stage.getBoundingClientRect().height;
    // Prevent browser scroll anchoring from following content below the board.
    // Focus transfers already use preventScroll; ordinary user scrolling remains free.
    const page = document.documentElement;
    const anchoring = page.style.overflowAnchor;
    page.style.overflowAnchor = "none";
    restoreAnchoring = () => {
      page.style.overflowAnchor = anchoring;
    };
    boards.forEach((board, b) => {
      board.hidden = b !== index;
    });
    shown = index;
    stage.style.height = "";
    const newHeight = stage.getBoundingClientRect().height;
    if (motion && previous && oldHeight !== newHeight) {
      void animate(
        stage,
        [{ height: `${oldHeight}px` }, { height: `${newHeight}px` }],
        {
          duration: 500,
          easing: "ease-in-out",
        },
      ).then(() => {
        if (token !== revision) return;
        restoreAnchoring?.();
        restoreAnchoring = undefined;
      });
    } else {
      restoreAnchoring?.();
      restoreAnchoring = undefined;
    }
    destination.classList.add("spotlight-instant");
    measure(destination);
    // Commit the destination before allowing later card-to-card light movement.
    destination.getBoundingClientRect();
    if (previous && motion) destination.classList.remove("spotlight-instant");
    switches.forEach((button, b) =>
      button.setAttribute("aria-pressed", String(b === index)),
    );
    const visible = Array.from(
      destination.querySelectorAll<HTMLButtonElement>("[data-wall-case]"),
    );
    visible.forEach((card) => {
      card.tabIndex = Number(card.dataset.wallCase) === selected ? 0 : -1;
    });
    if (!visible.some((card) => card.tabIndex === 0)) visible[0].tabIndex = 0;
    if (previous !== destination)
      wall.querySelector<HTMLElement>("[data-wall-live]")!.textContent =
        boardLabels(index, visible.length).status;
    if (focusPending) {
      visible
        .find((card) => card.tabIndex === 0)
        ?.focus({ preventScroll: true });
      focusPending = false;
    }
    if (!motion || !previous) return;
    destination
      .querySelectorAll(".faya-wall-lamp")
      .forEach(
        (lamp) =>
          void animate(
            lamp,
            [
              { opacity: 0 },
              { opacity: 0.6, offset: 0.15 },
              { opacity: 0.1, offset: 0.25 },
              { opacity: 0.75, offset: 0.4 },
              { opacity: 0.4, offset: 0.55 },
              { opacity: 0.75 },
            ],
            { duration: 900, easing: "steps(1)", fill: "backwards" },
          ),
      );
    visible.forEach((card, i) => {
      void animate(
        card,
        [
          { translate: "0 -70px", scale: "1.35", rotate: "-7deg", opacity: 0 },
          {
            translate: "0 5px",
            scale: ".97",
            rotate: "2deg",
            opacity: 1,
            offset: 0.75,
          },
          { translate: "0 0", scale: "1", rotate: "0deg", opacity: 1 },
        ],
        {
          duration: 550,
          delay: i * 60,
          fill: "backwards",
          easing: "cubic-bezier(.3,.8,.2,1)",
        },
      );
    });
    destination.querySelectorAll(".faya-wall-pin").forEach((pin, i) => {
      void animate(
        pin,
        [{ scale: "0" }, { scale: "1.3", offset: 0.7 }, { scale: "1" }],
        { duration: 300, delay: 350 + i * 60, fill: "backwards" },
      );
    });
    destination
      .querySelectorAll<SVGGElement>("[data-string-from]")
      .forEach((group, i) => {
        const delay = 800 + i * 60;
        group
          .querySelectorAll<SVGPathElement>(
            ".yarn-base, .yarn-shadow, .yarn-glow",
          )
          .forEach((path) => {
            const length = path.getTotalLength();
            void animate(
              path,
              [
                {
                  strokeDasharray: `${length} ${length}`,
                  strokeDashoffset: `${length}`,
                },
                {
                  strokeDasharray: `${length} ${length}`,
                  strokeDashoffset: "0",
                },
              ],
              { duration: 550, delay, fill: "backwards", easing: "ease-out" },
            );
          });
        group.querySelectorAll(".yarn-twist, .yarn-comet").forEach((path) => {
          void animate(path, [{ opacity: 0 }, { opacity: 1 }], {
            duration: 180,
            delay: delay + 550,
            fill: "backwards",
          });
        });
      });
  };
  const measure = (board: HTMLElement) => {
    const count = board.querySelectorAll("[data-wall-case]").length;
    const slot = selected - Number(board.dataset.wallBoard) * CASES_PER_BOARD;
    board.classList.toggle("has-spotlight", slot >= 0 && slot < count);
    if (board.hidden || !wide.matches) return;
    const width = board.clientWidth,
      height = board.clientHeight;
    if (!width || !height) return;
    const svg = board.querySelector<SVGSVGElement>(".faya-wall-string")!;
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.querySelectorAll<SVGGElement>("[data-string-from]").forEach((group) => {
      const start = pixelPinPoint(
        Number(group.dataset.stringFrom),
        count,
        width,
        height,
      );
      const end = pixelPinPoint(
        Number(group.dataset.stringTo),
        count,
        width,
        height,
      );
      group
        .querySelectorAll("path")
        .forEach((path) =>
          path.setAttribute(
            "d",
            `M ${start.x} ${start.y} Q ${(start.x + end.x) / 2} ${(start.y + end.y) / 2 + 14} ${end.x} ${end.y}`,
          ),
        );
    });
    if (slot >= 0 && slot < count) {
      const centre = lampCentre(slot, count, width, height);
      board.querySelectorAll<HTMLElement>(".faya-wall-lamp").forEach((lamp) => {
        lamp.style.setProperty("--pool-width", `${width * 0.45}px`);
        lamp.style.setProperty(
          "--pool-height",
          `${cardHeight((width * CARD_WIDTH) / 100) * CARD_SCALE * 1.7}px`,
        );
        lamp.style.setProperty("--lx", `${centre.x}%`);
        lamp.style.setProperty("--ly", `${centre.y}%`);
      });
    }
  };
  const observer = new ResizeObserver((entries) =>
    entries.forEach((entry) => measure(entry.target as HTMLElement)),
  );
  boards.forEach((board) => observer.observe(board));
  const sync = (index: number, motion = true) => {
    const previousSelection = selected;
    selected = index;
    const instant = !motion || calm() || previousSelection < 0;
    boards.forEach((board) =>
      board.classList.toggle("spotlight-instant", instant),
    );
    cards.forEach((card, i) => {
      card.setAttribute("aria-selected", String(i === index));
      card.tabIndex = i === index ? 0 : -1;
    });
    wall
      .querySelectorAll<HTMLElement>("[data-wall-pin]")
      .forEach((pin) =>
        pin.classList.toggle(
          "is-selected",
          Number(pin.dataset.wallPin) === index,
        ),
      );
    boards.forEach((board, b) => {
      const slot = index - b * CASES_PER_BOARD;
      const svg = board.querySelector(".faya-wall-string")!;
      const groups = Array.from(
        svg.querySelectorAll<SVGGElement>("[data-string-from]"),
      );
      groups.forEach((group) =>
        group.classList.toggle(
          "is-hot",
          Number(group.dataset.stringFrom) === slot ||
            Number(group.dataset.stringTo) === slot,
        ),
      );
      groups
        .sort(
          (a, b) =>
            Number(a.classList.contains("is-hot")) -
            Number(b.classList.contains("is-hot")),
        )
        .forEach((group) => svg.append(group));
      measure(board);
    });
    if (wide.matches && boardIndex(index) !== requested)
      void show(boardIndex(index), motion && !calm());
  };
  cards.forEach((card, index) => {
    card.addEventListener("click", () => {
      if (wide.matches) select(index);
    });
    card.addEventListener("keydown", (event) => {
      if (
        !wide.matches ||
        ![
          "ArrowLeft",
          "ArrowRight",
          "ArrowUp",
          "ArrowDown",
          "Home",
          "End",
        ].includes(event.key)
      )
        return;
      event.preventDefault();
      const next = boardKeyStep(index, cards.length, event.key);
      focusPending = boardIndex(next) !== shown;
      select(next);
      if (!focusPending) cards[next].focus({ preventScroll: true });
    });
  });
  switches.forEach((button, b) =>
    button.addEventListener("click", (event) => {
      focusPending = event.detail === 0;
      select(boardIndex(selected) === b ? selected : b * CASES_PER_BOARD);
      if (requested === shown && focusPending) {
        cards[selected].focus({ preventScroll: true });
        focusPending = false;
      }
    }),
  );
  // Do not steal focus if the visitor navigates elsewhere during an outgoing animation.
  document.addEventListener("focusin", (event) => {
    if (!wall.contains(event.target as Node)) focusPending = false;
  });
  const settle = () => {
    cancel();
    if (wide.matches && selected >= 0) void show(boardIndex(selected), false);
    else {
      stage.style.height = "";
      requested = -1;
    }
  };
  document.addEventListener("portfolio:preferences", settle);
  matchMedia("(prefers-reduced-motion: reduce)").addEventListener(
    "change",
    settle,
  );
  return { cards, sync, settle };
}
