/** How far text must keep from the portrait's centre line so it follows the outline. Pure functions, no DOM. */

/** Reach of the figure at a height, both as fractions of its size. Takes the widest row within `spread` so a line never clips a curl. */
export function reach(edge: readonly number[], at: number, spread = 0.03): number {
  const n = edge.length;
  if (at + spread < 0) return 0;
  const from = Math.max(0, Math.floor((at - spread) * n));
  const to = Math.min(n - 1, Math.floor((at + spread) * n));
  if (from > n - 1) return edge[n - 1];
  let widest = 0;
  for (let i = from; i <= to; i++) widest = Math.max(widest, edge[i]);
  return widest;
}

/** Averages a few heights so lines glide around the outline instead of stepping along it. `half` is half the line's height. */
export function glide(edge: readonly number[], at: number, half = 0.012): number {
  let sum = 0;
  for (let i = -3; i <= 3; i++) sum += reach(edge, at + i * 0.018, Math.max(0.03, half));
  return Math.max(sum / 7, reach(edge, at, half));
}

/** Which kernel the portrait shows at a point of the scroll, from 0 to 1. */
export function stepAt<T>(steps: readonly T[], progress: number): T {
  return steps[Math.min(steps.length - 1, Math.max(0, Math.floor(progress * steps.length)))];
}
