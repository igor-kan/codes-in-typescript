import { ShortestPaths, WeightedEdge } from "./types.js";

export function bellmanFord(
  vertices: number,
  source: number,
  edges: readonly WeightedEdge[],
): ShortestPaths {
  if (!Number.isInteger(vertices) || vertices < 0) {
    throw new Error("vertices must be a non-negative integer");
  }
  if (!Number.isInteger(source) || source < 0 || source >= vertices) {
    throw new Error("source must be a valid vertex");
  }
  for (const edge of edges) {
    if (!Number.isInteger(edge.from) || !Number.isInteger(edge.to)) {
      throw new Error("edge endpoints must be integers");
    }
    if (
      edge.from < 0 || edge.to < 0 ||
      edge.from >= vertices || edge.to >= vertices
    ) {
      throw new Error("edge endpoint out of range");
    }
    if (!Number.isFinite(edge.weight)) {
      throw new Error("edge weight must be finite");
    }
  }
  const dist = new Float64Array(vertices);
  dist.fill(Infinity);
  dist[source] = 0;
  for (let round = 0; round < vertices - 1; round++) {
    let changed = false;
    for (const edge of edges) {
      if (dist[edge.from] === Infinity) continue;
      const candidate = dist[edge.from] + edge.weight;
      if (candidate < dist[edge.to]) {
        dist[edge.to] = candidate;
        changed = true;
      }
    }
    if (!changed) break;
  }
  let negativeCycle = false;
  for (const edge of edges) {
    if (dist[edge.from] === Infinity) continue;
    if (dist[edge.from] + edge.weight < dist[edge.to]) {
      negativeCycle = true;
      break;
    }
  }
  return { dist: Array.from(dist), negativeCycle };
}
