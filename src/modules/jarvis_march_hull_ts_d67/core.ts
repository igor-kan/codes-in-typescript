import { HullResult, Point2D } from "./types.js";

function cross(o: Point2D, a: Point2D, b: Point2D): number {
  return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
}

function dist2(a: Point2D, b: Point2D): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return dx * dx + dy * dy;
}

export function jarvisHull(points: readonly Point2D[]): HullResult {
  const n = points.length;
  for (const point of points) {
    if (!Number.isFinite(point.x) || !Number.isFinite(point.y)) {
      throw new Error("coordinates must be finite");
    }
  }
  if (n === 0) return { hull: [], area2: 0 };
  if (n === 1) return { hull: [0], area2: 0 };
  let pivot = -1;
  for (let i = 1; i < n; i++) {
    if (points[i].x !== points[0].x || points[i].y !== points[0].y) {
      pivot = i;
      break;
    }
  }
  if (pivot === -1) return { hull: [0], area2: 0 };
  let nonCollinear = false;
  for (let i = 1; i < n; i++) {
    if (i === pivot) continue;
    if (cross(points[0], points[pivot], points[i]) !== 0) {
      nonCollinear = true;
      break;
    }
  }
  if (!nonCollinear) {
    let minIndex = 0;
    let maxIndex = 0;
    for (let i = 1; i < n; i++) {
      if (
        points[i].x < points[minIndex].x ||
        (points[i].x === points[minIndex].x && points[i].y < points[minIndex].y)
      ) {
        minIndex = i;
      }
      if (
        points[i].x > points[maxIndex].x ||
        (points[i].x === points[maxIndex].x && points[i].y > points[maxIndex].y)
      ) {
        maxIndex = i;
      }
    }
    const hull = minIndex === maxIndex ? [minIndex] : [minIndex, maxIndex];
    return { hull, area2: 0 };
  }
  let start = 0;
  for (let i = 1; i < n; i++) {
    if (
      points[i].x < points[start].x ||
      (points[i].x === points[start].x && points[i].y < points[start].y)
    ) {
      start = i;
    }
  }
  const hull: number[] = [];
  let current = start;
  let guard = 0;
  do {
    hull.push(current);
    let next = -1;
    for (let candidate = 0; candidate < n; candidate++) {
      if (candidate === current) continue;
      if (next === -1) {
        next = candidate;
        continue;
      }
      const turn = cross(points[current], points[next], points[candidate]);
      if (turn < 0) {
        next = candidate;
      } else if (
        turn === 0 &&
        dist2(points[current], points[candidate]) > dist2(points[current], points[next])
      ) {
        next = candidate;
      }
    }
    current = next;
    guard++;
    if (guard > n + 1) break;
  } while (current !== start);
  let area2 = 0;
  for (let i = 0; i < hull.length; i++) {
    const a = points[hull[i]];
    const b = points[hull[(i + 1) % hull.length]];
    area2 += a.x * b.y - a.y * b.x;
  }
  return { hull, area2: Math.abs(area2) };
}
