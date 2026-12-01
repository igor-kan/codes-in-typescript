import { TwoSatResult } from "./types.js";

export function solveTwoSat(
  numVariables: number,
  clauses: readonly (readonly [number, number])[],
): TwoSatResult {
  if (!Number.isInteger(numVariables) || numVariables < 0) {
    throw new Error("variable count must be a non-negative integer");
  }
  const nodes = 2 * numVariables;
  const graph: number[][] = Array.from({ length: nodes }, () => []);
  const reverse: number[][] = Array.from({ length: nodes }, () => []);
  const addEdge = (u: number, v: number): void => {
    graph[u].push(v);
    reverse[v].push(u);
  };
  for (const clause of clauses) {
    const a = clause[0];
    const b = clause[1];
    if (!Number.isInteger(a) || !Number.isInteger(b) || a < 0 || a >= nodes || b < 0 || b >= nodes) {
      throw new Error("literal out of range");
    }
    addEdge(a ^ 1, b);
    addEdge(b ^ 1, a);
  }
  const seen = new Uint8Array(nodes);
  const order: number[] = [];
  for (let start = 0; start < nodes; start++) {
    if (seen[start] !== 0) continue;
    const stack: Array<[number, number]> = [[start, 0]];
    seen[start] = 1;
    while (stack.length > 0) {
      const frame = stack[stack.length - 1];
      const node = frame[0];
      const index = frame[1];
      if (index < graph[node].length) {
        const next = graph[node][index];
        frame[1] = index + 1;
        if (seen[next] === 0) {
          seen[next] = 1;
          stack.push([next, 0]);
        }
      } else {
        order.push(node);
        stack.pop();
      }
    }
  }
  const component = new Int32Array(nodes).fill(-1);
  let componentCount = 0;
  for (let i = order.length - 1; i >= 0; i--) {
    const start = order[i];
    if (component[start] !== -1) continue;
    const stack: number[] = [start];
    component[start] = componentCount;
    while (stack.length > 0) {
      const node = stack.pop() as number;
      for (const next of reverse[node]) {
        if (component[next] === -1) {
          component[next] = componentCount;
          stack.push(next);
        }
      }
    }
    componentCount++;
  }
  const indegree = new Int32Array(componentCount);
  const dag: number[][] = Array.from({ length: componentCount }, () => []);
  for (let u = 0; u < nodes; u++) {
    const cu = component[u];
    for (const v of graph[u]) {
      const cv = component[v];
      if (cu !== cv) {
        dag[cu].push(cv);
        indegree[cv]++;
      }
    }
  }
  const rank = new Int32Array(componentCount).fill(-1);
  const queue: number[] = [];
  for (let c = 0; c < componentCount; c++) {
    if (indegree[c] === 0) queue.push(c);
  }
  let placed = 0;
  for (let head = 0; head < queue.length; head++) {
    const c = queue[head];
    rank[c] = placed++;
    for (const next of dag[c]) {
      indegree[next]--;
      if (indegree[next] === 0) queue.push(next);
    }
  }
  const assignment = new Int8Array(numVariables);
  for (let variable = 0; variable < numVariables; variable++) {
    const falseLiteral = 2 * variable;
    const trueLiteral = falseLiteral + 1;
    if (component[falseLiteral] === component[trueLiteral]) {
      return { satisfiable: false, assignment };
    }
    assignment[variable] = rank[component[trueLiteral]] > rank[component[falseLiteral]] ? 1 : 0;
  }
  return { satisfiable: true, assignment };
}
