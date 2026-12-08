import { FlowResult } from "./types.js";

interface ResidualEdge {
  to: number;
  rev: number;
  cap: number;
}

export function pushRelabelMaxFlow(
  vertices: number,
  source: number,
  sink: number,
  edges: readonly (readonly [number, number, number])[],
): FlowResult {
  if (!Number.isInteger(vertices) || vertices < 0) {
    throw new Error("vertices must be a non-negative integer");
  }
  if (!Number.isInteger(source) || !Number.isInteger(sink) ||
      source < 0 || sink < 0 || source >= vertices || sink >= vertices) {
    throw new Error("source and sink must be valid vertices");
  }
  if (source === sink) throw new Error("source and sink must differ");
  const adjacency: ResidualEdge[][] = [];
  for (let i = 0; i < vertices; i++) adjacency.push([]);
  for (const edge of edges) {
    const from = edge[0];
    const to = edge[1];
    const capacity = edge[2];
    if (!Number.isInteger(from) || !Number.isInteger(to)) {
      throw new Error("edge endpoints must be integers");
    }
    if (from < 0 || to < 0 || from >= vertices || to >= vertices) {
      throw new Error("edge endpoint out of range");
    }
    if (!Number.isFinite(capacity) || capacity < 0) {
      throw new Error("edge capacity must be finite and non-negative");
    }
    const forward: ResidualEdge = { to, rev: adjacency[to].length, cap: capacity };
    const backward: ResidualEdge = { to: from, rev: adjacency[from].length, cap: 0 };
    adjacency[from].push(forward);
    adjacency[to].push(backward);
  }
  const height = new Int32Array(vertices);
  const excess = new Float64Array(vertices);
  const current = new Int32Array(vertices);
  const queued = new Uint8Array(vertices);
  const queue: number[] = [];
  height[source] = vertices;
  for (const edge of adjacency[source]) {
    if (edge.cap > 0) {
      const pushed = edge.cap;
      edge.cap = 0;
      adjacency[edge.to][edge.rev].cap += pushed;
      excess[edge.to] += pushed;
      excess[source] -= pushed;
    }
  }
  for (let v = 0; v < vertices; v++) {
    if (v !== source && v !== sink && excess[v] > 0) {
      queue.push(v);
      queued[v] = 1;
    }
  }
  const discharge = (start: number): void => {
    while (excess[start] > 0) {
      if (current[start] < adjacency[start].length) {
        const edge = adjacency[start][current[start]];
        if (edge.cap > 0 && height[start] === height[edge.to] + 1) {
          const pushed = Math.min(excess[start], edge.cap);
          edge.cap -= pushed;
          adjacency[edge.to][edge.rev].cap += pushed;
          excess[start] -= pushed;
          excess[edge.to] += pushed;
          if (edge.to !== source && edge.to !== sink && queued[edge.to] === 0 && excess[edge.to] > 0) {
            queue.push(edge.to);
            queued[edge.to] = 1;
          }
        } else {
          current[start]++;
        }
      } else {
        let lowest = Infinity;
        for (const edge of adjacency[start]) {
          if (edge.cap > 0 && height[edge.to] < lowest) lowest = height[edge.to];
        }
        height[start] = lowest + 1;
        current[start] = 0;
      }
    }
  };
  let head = 0;
  while (head < queue.length) {
    const vertex = queue[head];
    head++;
    queued[vertex] = 0;
    discharge(vertex);
  }
  return { maxFlow: excess[sink], source, sink };
}
