import { ClosestPairResult, Point2D } from "./types.js";

function squaredDistance(a: Point2D, b: Point2D): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return dx * dx + dy * dy;
}

export function closestPair(points: readonly Point2D[]): ClosestPairResult {
  const n = points.length;
  if (n < 2) throw new Error("at least two points are required");
  for (const point of points) {
    if (!Number.isFinite(point.x) || !Number.isFinite(point.y)) {
      throw new Error("coordinates must be finite");
    }
  }
  const order: number[] = [];
  for (let i = 0; i < n; i++) order.push(i);
  order.sort((a, b) => points[a].x - points[b].x || points[a].y - points[b].y);
  let bestSquared = Infinity;
  let bestLeft = -1;
  let bestRight = -1;
  const consider = (value: number, a: number, b: number): void => {
    if (value < bestSquared) {
      bestSquared = value;
      bestLeft = a;
      bestRight = b;
    }
  };
  const sortRangeByY = (lo: number, hi: number): void => {
    const slice = order.slice(lo, hi);
    slice.sort((a, b) => points[a].y - points[b].y || points[a].x - points[b].x);
    for (let i = 0; i < slice.length; i++) order[lo + i] = slice[i];
  };
  const solve = (lo: number, hi: number): void => {
    if (hi - lo <= 3) {
      for (let i = lo; i < hi; i++) {
        for (let j = i + 1; j < hi; j++) {
          consider(squaredDistance(points[order[i]], points[order[j]]), order[i], order[j]);
        }
      }
      sortRangeByY(lo, hi);
      return;
    }
    const mid = (lo + hi) >> 1;
    const splitX = points[order[mid]].x;
    solve(lo, mid);
    solve(mid, hi);
    sortRangeByY(lo, hi);
    const strip: number[] = [];
    for (let i = lo; i < hi; i++) {
      const point = points[order[i]];
      const dx = point.x - splitX;
      if (dx * dx < bestSquared) strip.push(order[i]);
    }
    for (let i = 0; i < strip.length; i++) {
      for (let j = i + 1; j < strip.length; j++) {
        const dy = points[strip[j]].y - points[strip[i]].y;
        if (dy * dy >= bestSquared) break;
        consider(squaredDistance(points[strip[i]], points[strip[j]]), strip[i], strip[j]);
      }
    }
  };
  solve(0, n);
  return { distance: Math.sqrt(bestSquared), left: bestLeft, right: bestRight };
}
