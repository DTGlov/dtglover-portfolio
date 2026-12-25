// Same timed-release enhancement as Faya Breach, using ReleaseLink markup.
// One timer for all timed releases. Re-arm long waits and refresh sleeping tabs.
const releases = Array.from(
  document.querySelectorAll<HTMLElement>(".faya-side [data-release-at]"),
);
const shorts = Array.from(
  document.querySelectorAll<HTMLAnchorElement>(
    ".faya-side [data-short-release-at]",
  ),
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
    delete element.dataset.releaseAt;
    delete element.dataset.watchUrl;
  });
  shorts.forEach((link) => {
    if (!link.dataset.shortReleaseAt) return;
    const at = Date.parse(link.dataset.shortReleaseAt);
    if (!Number.isFinite(at)) return;
    if (at > now) {
      next = Math.min(next, at - now);
      return;
    }
    link.href = link.dataset.watchUrl!; // Build-validated, opt-in autoRelease URLs only.
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.removeAttribute("aria-disabled");
    link.querySelector(".short-link")!.textContent = "Watch the Short ↗";
    delete link.dataset.shortReleaseAt;
    delete link.dataset.watchUrl;
  });
  if (Number.isFinite(next))
    releaseTimer = setTimeout(refreshReleases, Math.min(next, 2147483647));
};
refreshReleases();
document.addEventListener("visibilitychange", refreshReleases);
window.addEventListener("pageshow", refreshReleases);
