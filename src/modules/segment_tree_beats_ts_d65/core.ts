import { BeatsStats } from "./types.js";

export class BeatsTree {
  private readonly length: number;
  private readonly max1: number[];
  private readonly max2: number[];
  private readonly maxCount: number[];
  private readonly sums: number[];

  constructor(values: readonly number[]) {
    this.length = values.length;
    for (const value of values) {
      if (!Number.isFinite(value)) throw new Error("values must be finite");
    }
    const capacity = 4 * Math.max(1, this.length) + 4;
    this.max1 = new Array<number>(capacity).fill(-Infinity);
    this.max2 = new Array<number>(capacity).fill(-Infinity);
    this.maxCount = new Array<number>(capacity).fill(0);
    this.sums = new Array<number>(capacity).fill(0);
    if (this.length > 0) this.build(1, 0, this.length, values);
  }

  private build(idx: number, lo: number, hi: number, values: readonly number[]): void {
    if (hi - lo === 1) {
      const value = values[lo];
      this.max1[idx] = value;
      this.maxCount[idx] = 1;
      this.sums[idx] = value;
      return;
    }
    const mid = (lo + hi) >> 1;
    this.build(idx * 2, lo, mid, values);
    this.build(idx * 2 + 1, mid, hi, values);
    this.pull(idx);
  }

  private pull(idx: number): void {
    const left = idx * 2;
    const right = left + 1;
    this.sums[idx] = this.sums[left] + this.sums[right];
    const ml = this.max1[left];
    const mr = this.max1[right];
    if (ml > mr) {
      this.max1[idx] = ml;
      this.maxCount[idx] = this.maxCount[left];
      this.max2[idx] = Math.max(this.max2[left], mr);
    } else if (mr > ml) {
      this.max1[idx] = mr;
      this.maxCount[idx] = this.maxCount[right];
      this.max2[idx] = Math.max(this.max2[right], ml);
    } else {
      this.max1[idx] = ml;
      this.maxCount[idx] = this.maxCount[left] + this.maxCount[right];
      this.max2[idx] = Math.max(this.max2[left], this.max2[right]);
    }
  }

  private applyChmin(idx: number, value: number): void {
    if (this.max1[idx] <= value) return;
    this.sums[idx] -= (this.max1[idx] - value) * this.maxCount[idx];
    this.max1[idx] = value;
  }

  private push(idx: number): void {
    const limit = this.max1[idx];
    const left = idx * 2;
    const right = left + 1;
    if (this.max1[left] > limit) this.applyChmin(left, limit);
    if (this.max1[right] > limit) this.applyChmin(right, limit);
  }

  private update(idx: number, lo: number, hi: number, left: number, right: number, value: number): void {
    if (hi <= left || right <= lo || this.max1[idx] <= value) return;
    if (left <= lo && hi <= right && this.max2[idx] < value) {
      this.applyChmin(idx, value);
      return;
    }
    if (hi - lo === 1) {
      this.applyChmin(idx, value);
      return;
    }
    this.push(idx);
    const mid = (lo + hi) >> 1;
    this.update(idx * 2, lo, mid, left, right, value);
    this.update(idx * 2 + 1, mid, hi, left, right, value);
    this.pull(idx);
  }

  public rangeChmin(left: number, right: number, value: number): void {
    if (!Number.isInteger(left) || !Number.isInteger(right) ||
        left < 0 || right > this.length || left > right) {
      throw new Error("invalid range");
    }
    if (!Number.isFinite(value)) throw new Error("value must be finite");
    if (left === right) return;
    this.update(1, 0, this.length, left, right, value);
  }

  private sumNode(idx: number, lo: number, hi: number, left: number, right: number): number {
    if (hi <= left || right <= lo) return 0;
    if (left <= lo && hi <= right) return this.sums[idx];
    this.push(idx);
    const mid = (lo + hi) >> 1;
    return this.sumNode(idx * 2, lo, mid, left, right) +
      this.sumNode(idx * 2 + 1, mid, hi, left, right);
  }

  public querySum(left: number, right: number): number {
    if (!Number.isInteger(left) || !Number.isInteger(right) ||
        left < 0 || right > this.length || left > right) {
      throw new Error("invalid range");
    }
    if (left === right) return 0;
    return this.sumNode(1, 0, this.length, left, right);
  }

  private maxNode(idx: number, lo: number, hi: number, left: number, right: number): number {
    if (hi <= left || right <= lo) return -Infinity;
    if (left <= lo && hi <= right) return this.max1[idx];
    this.push(idx);
    const mid = (lo + hi) >> 1;
    return Math.max(
      this.maxNode(idx * 2, lo, mid, left, right),
      this.maxNode(idx * 2 + 1, mid, hi, left, right),
    );
  }

  public queryMax(left: number, right: number): number {
    if (!Number.isInteger(left) || !Number.isInteger(right) ||
        left < 0 || right > this.length || left > right) {
      throw new Error("invalid range");
    }
    if (left === right) return -Infinity;
    return this.maxNode(1, 0, this.length, left, right);
  }

  public summary(): BeatsStats {
    if (this.length === 0) return { length: 0, maxValue: null, sum: 0 };
    return { length: this.length, maxValue: this.max1[1], sum: this.sums[1] };
  }
}
