import { McfResult } from "./types.js";

interface FlowArc {
  to: number;
  rev: number;
  cap: number;
  cost: number;
}

export class MinCostMaxFlow {
  private readonly adj: FlowArc[][];

  constructor(private readonly n: number) {
    this.adj = Array.from({ length: n }, () => []);
  }

  public addEdge(u: number, v: number, cap: number, cost: number): void {
    this.adj[u].push({ to: v, rev: this.adj[v].length, cap, cost });
    this.adj[v].push({ to: u, rev: this.adj[u].length - 1, cap: 0, cost: -cost });
  }

  public minCostFlow(s: number, t: number): McfResult {
    let flow = 0;
    let cost = 0;
    const inf = Number.MAX_SAFE_INTEGER;
    for (;;) {
      const dist = new Array<number>(this.n).fill(inf);
      const inQueue = new Array<boolean>(this.n).fill(false);
      const prevV = new Int32Array(this.n).fill(-1);
      const prevE = new Int32Array(this.n).fill(-1);
      dist[s] = 0;
      const queue: number[] = [s];
      inQueue[s] = true;
      for (let h = 0; h < queue.length; h++) {
        const u = queue[h];
        inQueue[u] = false;
        for (let ei = 0; ei < this.adj[u].length; ei++) {
          const e = this.adj[u][ei];
          if (e.cap > 0 && dist[u] + e.cost < dist[e.to]) {
            dist[e.to] = dist[u] + e.cost;
            prevV[e.to] = u;
            prevE[e.to] = ei;
            if (!inQueue[e.to]) {
              inQueue[e.to] = true;
              queue.push(e.to);
            }
          }
        }
      }
      if (prevV[t] === -1) break;
      let add = inf;
      let v = t;
      while (v !== s) {
        const u = prevV[v];
        add = Math.min(add, this.adj[u][prevE[v]].cap);
        v = u;
      }
      v = t;
      while (v !== s) {
        const u = prevV[v];
        const e = this.adj[u][prevE[v]];
        e.cap -= add;
        this.adj[v][e.rev].cap += add;
        v = u;
      }
      flow += add;
      cost += add * dist[t];
    }
    return { flow, cost };
  }
}
