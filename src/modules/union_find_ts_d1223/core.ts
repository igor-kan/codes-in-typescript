export class UnionFind {
  private readonly parent: Int32Array;
  private readonly sz: Int32Array;
  private comps: number;
  constructor(n: number) {
    this.parent = new Int32Array(n);
    this.sz = new Int32Array(n).fill(1);
    for (let i = 0; i < n; i++) this.parent[i] = i;
    this.comps = n;
  }
  find(x: number): number {
    while (this.parent[x] !== x) {
      this.parent[x] = this.parent[this.parent[x]];
      x = this.parent[x];
    }
    return x;
  }
  union(a: number, b: number): boolean {
    let ra = this.find(a), rb = this.find(b);
    if (ra === rb) return false;
    if (this.sz[ra] < this.sz[rb]) { const t = ra; ra = rb; rb = t; }
    this.parent[rb] = ra; this.sz[ra] += this.sz[rb]; this.comps--;
    return true;
  }
  components(): number { return this.comps; }
  sizeOf(x: number): number { return this.sz[this.find(x)]; }
}
