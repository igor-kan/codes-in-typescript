import { Containment, PolyPoint } from "./types.js";

function onSegment(a: PolyPoint, b: PolyPoint, p: PolyPoint): boolean {
  const cross = (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x);
  if (cross !== 0) return false;
  return (
    p.x >= Math.min(a.x, b.x) &&
    p.x <= Math.max(a.x, b.x) &&
    p.y >= Math.min(a.y, b.y) &&
    p.y <= Math.max(a.y, b.y)
  );
}

export function pointInPolygon(
  polygon: readonly PolyPoint[],
  query: PolyPoint,
): Containment {
  const n = polygon.length;
  if (n < 3) return { inside: false, boundary: false };
  let inside = false;
  for (let i = 0, j = n - 1; i < n; j = i, i++) {
    const a = polygon[j];
    const b = polygon[i];
    if (onSegment(a, b, query)) return { inside: true, boundary: true };
    const straddles = (a.y > query.y) !== (b.y > query.y);
    if (!straddles) continue;
    const xCross = a.x + ((query.y - a.y) * (b.x - a.x)) / (b.y - a.y);
    if (query.x < xCross) inside = !inside;
  }
  return { inside, boundary: false };
}
