/** One rope holds at most ten lanterns, preserving catalogue order. */
export function chunkStrings<T>(items: readonly T[]): T[][] {
  return Array.from({ length: Math.ceil(items.length / 10) }, (_, i) =>
    items.slice(i * 10, i * 10 + 10),
  );
}
export function storyIndex(index: number, count: number, key: string): number {
  if (!count) return -1;
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  if (key === "ArrowLeft") return (index + count - 1) % count;
  if (key === "ArrowRight") return (index + 1) % count;
  return index;
}
export function hashIndex(hash: string, ids: readonly string[]): number {
  try {
    return hash.startsWith("#story-")
      ? ids.indexOf(decodeURIComponent(hash.slice(7)))
      : -1;
  } catch {
    return -1;
  }
}
