import { EulerResult } from "./types.js";

interface Arc {
  readonly to: number;
  readonly id: number;
}

export function eulerianCircuit(
  vertices: number,
  edges: readonly (readonly [number, number])[],
): EulerResult {
  if (!Number.isInteger(vertices) || vertices < 0) {
    throw new Error("vertices must be a non-negative integer");
  }
  const adjacency: Arc[][] = [];
  for (let v = 0; v < vertices; v++) adjacency.push([]);
  for (let id = 0; id < edges.length; id++) {
    const [u, v] = edges[id];
    if (!Number.isInteger(u) || !Number.isInteger(v)) {
      throw new Error("edge endpoints must be integers");
    }
    if (u < 0 || v < 0 || u >= vertices || v >= vertices) {
      throw new Error("edge endpoint out of range");
    }
    adjacency[u].push({ to: v, id });
    adjacency[v].push({ to: u, id });
  }
  if (edges.length === 0) {
    return { circuit: [], edges: 0, ok: true };
  }
  let start = -1;
  for (let v = 0; v < vertices; v++) {
    if (adjacency[v].length > 0) {
      start = v;
      break;
    }
  }
  const used = new Uint8Array(edges.length);
  const cursor = new Int32Array(vertices);
  const stack: number[] = [start];
  const reversed: number[] = [];
  while (stack.length > 0) {
    const v = stack[stack.length - 1];
    const arcs = adjacency[v];
    while (cursor[v] < arcs.length && used[arcs[cursor[v]].id] === 1) {
      cursor[v]++;
    }
    if (cursor[v] < arcs.length) {
      const arc = arcs[cursor[v]];
      cursor[v]++;
      used[arc.id] = 1;
      stack.push(arc.to);
    } else {
      stack.pop();
      reversed.push(v);
    }
  }
  const circuit: number[] = [];
  for (let i = reversed.length - 1; i >= 0; i--) circuit.push(reversed[i]);
  let consumed = 0;
  for (let id = 0; id < edges.length; id++) {
    if (used[id] === 1) consumed++;
  }
  const closed = circuit.length > 0 && circuit[0] === circuit[circuit.length - 1];
  const ok = consumed === edges.length && closed;
  return { circuit, edges: edges.length, ok };
}
