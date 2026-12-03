import { SparseTableStats } from "./types.js";

export class SparseTable {
  private readonly values: number[];
  private readonly table: number[][];
  private readonly logs: number[];

  constructor(values: readonly number[]) {
    this.values = Array.from(values);
    for (const value of this.values) {
      if (!Number.isFinite(value)) throw new Error("values must be finite");
    }
    const n = this.values.length;
    this.logs = new Array<number>(n + 1).fill(0);
    for (let i = 2; i <= n; i++) this.logs[i] = this.logs[i >> 1] + 1;
    this.table = [];
    if (n === 0) return;
    const base: number[] = new Array<number>(n);
    for (let i = 0; i < n; i++) base[i] = i;
    this.table.push(base);
    for (let k = 1; (1 << k) <= n; k++) {
      const span = 1 << k;
      const half = span >> 1;
      const prev = this.table[k - 1];
      const level: number[] = new Array<number>(n - span + 1);
      for (let i = 0; i + span <= n; i++) {
        const a = prev[i];
        const b = prev[i + half];
        level[i] = this.values[a] <= this.values[b] ? a : b;
      }
      this.table.push(level);
    }
  }

  public queryIndex(left: number, right: number): number {
    if (!Number.isInteger(left) || !Number.isInteger(right) ||
        left < 0 || right > this.values.length || left >= right) {
      throw new Error("invalid range");
    }
    const length = right - left;
    const k = this.logs[length];
    const span = 1 << k;
    const a = this.table[k][left];
    const b = this.table[k][right - span];
    return this.values[a] <= this.values[b] ? a : b;
  }

  public queryValue(left: number, right: number): number {
    return this.values[this.queryIndex(left, right)];
  }

  public summary(): SparseTableStats {
    return { length: this.values.length, levels: this.table.length };
  }
}
