import { GhEdge, GhTree, GhTreeEdge } from "./types.js";

interface ResEdge {
  to: number;
  rev: number;
  cap: number;
}

interface TreeLink {
  to: number;
  w: number;
}

export class GomoryHu {
  private readonly n: number;
  private readonly parent: number[];
  private readonly cut: number[];
  private readonly treeAdj: TreeLink[][];

  constructor(n: number, edges: readonly GhEdge[]) {
    this.n = n;
    this.parent = new Array<number>(n).fill(0);
    this.cut = new Array<number>(n).fill(0);
    for (let s = 1; s < n; s++) {
      const res = this.maxFlow(edges, s, this.parent[s]);
      this.cut[s] = res.flow;
      for (let i = s + 1; i < n; i++) {
        if (this.parent[i] === this.parent[s] && res.reach[i]) {
          this.parent[i] = s;
        }
      }
    }
    this.treeAdj = Array.from({ length: n }, () => []);
    for (let i = 1; i < n; i++) {
      this.treeAdj[i].push({ to: this.parent[i], w: this.cut[i] });
      this.treeAdj[this.parent[i]].push({ to: i, w: this.cut[i] });
    }
  }

  private maxFlow(edges: readonly GhEdge[], s: number, t: number): { flow: number; reach: boolean[] } {
    const n = this.n;
    const adj: ResEdge[][] = Array.from({ length: n }, () => []);
    const addArc = (a: number, b: number, cap: number): void => {
      adj[a].push({ to: b, rev: adj[b].length, cap });
      adj[b].push({ to: a, rev: adj[a].length - 1, cap: 0 });
    };
    for (const e of edges) {
      addArc(e.u, e.v, e.cap);
      addArc(e.v, e.u, e.cap);
    }
    let flow = 0;
    for (;;) {
      const level = new Int32Array(n).fill(-1);
      level[s] = 0;
      const q: number[] = [s];
      for (let h = 0; h < q.length; h++) {
        const u = q[h];
        for (const e of adj[u]) {
          if (e.cap > 0 && level[e.to] < 0) {
            level[e.to] = level[u] + 1;
            q.push(e.to);
          }
        }
      }
      if (level[t] < 0) break;
      const ptr = new Int32Array(n);
      const dfs = (u: number, pushed: number): number => {
        if (u === t || pushed === 0) return pushed;
        while (ptr[u] < adj[u].length) {
          const e = adj[u][ptr[u]];
          if (level[e.to] === level[u] + 1 && e.cap > 0) {
            const tr = dfs(e.to, Math.min(pushed, e.cap));
            if (tr > 0) {
              e.cap -= tr;
              adj[e.to][e.rev].cap += tr;
              return tr;
            }
          }
          ptr[u]++;
        }
        return 0;
      };
      for (;;) {
        const pushed = dfs(s, 1e9);
        if (pushed === 0) break;
        flow += pushed;
      }
    }
    const reach = new Array<boolean>(n).fill(false);
    reach[s] = true;
    const rq: number[] = [s];
    for (let h = 0; h < rq.length; h++) {
      const u = rq[h];
      for (const e of adj[u]) {
        if (e.cap > 0 && !reach[e.to]) {
          reach[e.to] = true;
          rq.push(e.to);
        }
      }
    }
    return { flow, reach };
  }

  public minCut(u: number, v: number): number {
    const seen = new Array<boolean>(this.n).fill(false);
    const queue: Array<{ node: number; best: number }> = [{ node: u, best: Number.POSITIVE_INFINITY }];
    seen[u] = true;
    for (let h = 0; h < queue.length; h++) {
      const cur = queue[h];
      if (cur.node === v) return cur.best;
      for (const link of this.treeAdj[cur.node]) {
        if (!seen[link.to]) {
          seen[link.to] = true;
          queue.push({ node: link.to, best: Math.min(cur.best, link.w) });
        }
      }
    }
    return 0;
  }

  public cutTree(): GhTree {
    const edges: GhTreeEdge[] = [];
    for (let i = 1; i < this.n; i++) {
      edges.push({ u: this.parent[i], v: i, cut: this.cut[i] });
    }
    return { edges };
  }
}
