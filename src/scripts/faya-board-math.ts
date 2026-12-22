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

export const CASES_PER_BOARD = 12;
export function chunkBoards<T>(cases: readonly T[]): T[][] {
  return Array.from(
    { length: Math.ceil(cases.length / CASES_PER_BOARD) },
    (_, i) => cases.slice(i * CASES_PER_BOARD, (i + 1) * CASES_PER_BOARD),
  );
}
export const boardIndex = (index: number) =>
  index < 0 ? -1 : Math.floor(index / CASES_PER_BOARD);
export function boardLabels(index: number, count: number) {
  const first = index * CASES_PER_BOARD + 1;
  const last = first + count - 1;
  const range =
    count === 1
      ? String(first).padStart(2, "0")
      : `${String(first).padStart(2, "0")}–${String(last).padStart(2, "0")}`;
  return {
    range,
    label: count === 1 ? `Case ${first}` : `Cases ${first} to ${last}`,
    status:
      count === 1
        ? `Showing case ${first}`
        : `Showing cases ${first} to ${last}`,
  };
}
export const boardRows = (count: number) =>
  Math.max(1, Math.ceil(Math.min(12, Math.max(0, count)) / 4));
export const boardHeightFactor = (count: number) => boardRows(count) / 3;
const rotations = [-3, 2, -1.5, 3, 2.5, -2.5, 1.5, -3, -1, 3, -2, 1.5];
// Small offsets leave room for the selected polaroid and its tilted neighbours.
const dx = [0, 0.2, 0, 0.2, -0.3, 0.5, 0.2, 0, 0.3, 0, 0.3, -1];
const dy = [1, -1, 2, 0, -1, 1.5, -1, 2, 0, 1, -1.5, 0];
export const CARD_WIDTH = 21;
export const BOARD_BOTTOM_INSET = 61;
export const CARD_SCALE = 1.12;
export const boardBottomInset = (containerWidth: number) =>
  BOARD_BOTTOM_INSET + containerWidth * 0.06;
// Border-box card: 6px padding, 16:9 cover, two-line caption (30px + 9px).
export const cardHeight = (width: number) => ((width - 12) * 9) / 16 + 12 + 39;
// One row clears the label and selected-card shadow; each additional row adds
// only its pitch. These container formulas mirror the wide wall CSS.
export const boardRowPitch = (containerWidth: number) =>
  containerWidth * 0.14 + 89;
export const boardInnerHeight = (containerWidth: number, count: number) =>
  boardRows(count) * boardRowPitch(containerWidth) +
  boardBottomInset(containerWidth) -
  20;
export const slotTop = (
  slot: number,
  count: number,
  _height: number,
  width: number,
) =>
  (slotGeometry(slot, count).top *
    boardRows(count) *
    boardRowPitch(width + 20)) /
  90;
export function slotGeometry(slot: number, count: number) {
  const col = slot % 4,
    row = Math.floor(slot / 4);
  return {
    left: 3 + col * 24.5 + dx[slot],
    top:
      (6 + row * 30 + dy[slot] + (col % 2 ? 2 : 0)) / boardHeightFactor(count),
    rotation: rotations[slot],
  };
}
export function snakeOrder(count: number): number[] {
  return [0, 1, 2, 3, 7, 6, 5, 4, 8, 9, 10, 11].filter((i) => i < count);
}
export function pinPoint(slot: number, count: number) {
  const { left, top } = slotGeometry(slot, count);
  return { x: left + CARD_WIDTH / 2, y: top };
}
export function stringSegments(count: number) {
  const order = snakeOrder(count);
  return order.slice(1).map((to, i) => {
    const from = order[i],
      start = pinPoint(from, count),
      end = pinPoint(to, count);
    return {
      from,
      to,
      d: `M ${start.x} ${start.y} Q ${(start.x + end.x) / 2} ${(start.y + end.y) / 2 + 5} ${end.x} ${end.y}`,
    };
  });
}
export function hotSegments(count: number, selected: number): number[] {
  return stringSegments(count).flatMap((segment, i) =>
    segment.from === selected || segment.to === selected ? [i] : [],
  );
}
// Pair identity is independent of layout, so resizing never restarts the web.
export function stringPairs(count: number) {
  const chain = stringSegments(count).map(({ from, to }) => ({ from, to }));
  const ties = [
    [0, 5],
    [2, 7],
    [5, 10],
    [3, 6],
    [8, 11],
  ];
  return [
    ...chain,
    ...ties
      .filter(([from, to]) => from < count && to < count)
      .map(([from, to]) => ({ from, to })),
  ];
}
export function hotPairs(count: number, selected: number) {
  return stringPairs(count).filter(
    ({ from, to }) => from === selected || to === selected,
  );
}
export function pixelPinPoint(
  slot: number,
  count: number,
  width: number,
  height: number,
) {
  const point = pinPoint(slot, count);
  return {
    x: (point.x * width) / 100,
    y: slotTop(slot, count, height, width) + 9,
  };
}
export function lampCentre(
  slot: number,
  count: number,
  width: number,
  height: number,
) {
  const point = pixelPinPoint(slot, count, width, height);
  return {
    x: width > 0 ? (point.x / width) * 100 : 50,
    y:
      height > 0
        ? ((slotTop(slot, count, height, width) +
            9 +
            (cardHeight((width * CARD_WIDTH) / 100) / 2 - 9) * CARD_SCALE) /
            height) *
          100
        : 50,
  };
}
// Reading order spans boards; Home/End stay within the current board.
export function boardKeyStep(
  index: number,
  count: number,
  key: string,
): number {
  if (count <= 0) return -1;
  const current = Math.max(0, Math.min(count - 1, index));
  const start = boardIndex(current) * CASES_PER_BOARD;
  if (key === "Home") return start;
  if (key === "End") return Math.min(count - 1, start + CASES_PER_BOARD - 1);
  const step =
    { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -4, ArrowDown: 4 }[key] ?? 0;
  return Math.max(0, Math.min(count - 1, current + step));
}
