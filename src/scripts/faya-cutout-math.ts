/** Keep the paper window inside the page, including pointers at the edges. */
export function followCutout(
  current: number,
  target: number,
  extent: number,
): number {
  return current + (Math.max(0, Math.min(extent, target)) - current) * 0.18;
}

/** Nine hard-cut vertices; alternating pages get a different scissor silhouette. */
export function cutoutPolygon(variant: number, tilt = 0): string {
  const points =
    variant % 2
      ? [
          [-0.9, -0.6],
          [-0.2, -0.94],
          [0.65, -0.8],
          [0.95, -0.1],
          [0.79, 0.7],
          [0.1, 0.94],
          [-0.55, 0.79],
          [-0.95, 0.3],
          [-0.79, -0.1],
        ]
      : [
          [-0.85, -0.72],
          [-0.1, -0.98],
          [0.7, -0.72],
          [0.92, -0.2],
          [0.78, 0.65],
          [0.2, 0.92],
          [-0.48, 0.8],
          [-0.96, 0.35],
          [-0.8, -0.15],
        ];
  const angle = (Math.max(-6, Math.min(6, tilt)) * Math.PI) / 180;
  const rotated = points.map(([x, y]) => [
    x * Math.cos(angle) - y * Math.sin(angle),
    x * Math.sin(angle) + y * Math.cos(angle),
  ]);
  return `polygon(${rotated.map(([x, y]) => `calc(var(--mx) + var(--radius) * ${x}) calc(var(--my) + var(--radius) * ${y})`).join(", ")})`;
}

/** Convert the pointer's document coordinates to the wrapper's local space. */
export function pagePoint(
  clientX: number,
  clientY: number,
  scrollY: number,
  left: number,
  pageTop: number,
) {
  return { x: clientX - left, y: clientY + scrollY - pageTop };
}
