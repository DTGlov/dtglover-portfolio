// Shared by the build and browser; deliberately independent of the private catalogue.
export interface BoardCase {
  key: string;
  released: boolean;
  publishAt?: string | null;
}
export function defaultCaseIndex(cases: BoardCase[]): number {
  const dated = cases.map((item, index) => ({
    index,
    released: item.released,
    time: item.publishAt ? Date.parse(item.publishAt) : NaN,
  }));
  const released = dated.filter((item) => item.released);
  if (released.length)
    return released.sort(
      (a, b) =>
        (Number.isFinite(b.time) ? b.time : b.index) -
        (Number.isFinite(a.time) ? a.time : a.index),
    )[0].index;
  return (
    dated.sort(
      (a, b) =>
        (Number.isFinite(a.time) ? a.time : Infinity) -
          (Number.isFinite(b.time) ? b.time : Infinity) || a.index - b.index,
    )[0]?.index ?? -1
  );
}
export function rovingIndex(index: number, count: number, key: string): number {
  if (count <= 0) return -1;
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  const current = Math.max(0, Math.min(count - 1, index));
  return (
    (current +
      (key === "ArrowRight" ? 1 : key === "ArrowLeft" ? -1 : 0) +
      count) %
    count
  );
}
export function progressThumb(
  scrollLeft: number,
  scrollWidth: number,
  clientWidth: number,
) {
  if (scrollWidth <= 0 || clientWidth >= scrollWidth)
    return { start: 0, size: 1 };
  const size = Math.max(0, clientWidth / scrollWidth);
  return {
    start: Math.max(0, Math.min(1 - size, scrollLeft / scrollWidth)),
    size,
  };
}
export const shouldShowArchive = (count: number) => count > 8;
export function parseFilmHash(hash: string, keys: string[]): string | null {
  try {
    const key = decodeURIComponent(hash.replace(/^#film-/, ""));
    return hash.startsWith("#film-") && keys.includes(key) ? key : null;
  } catch {
    return null;
  }
}
