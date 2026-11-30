import { WaveletSummary } from "./types.js";

export class WaveletMatrix {
  private readonly bits: number;
  private readonly zeroPrefix: Int32Array[];
  private readonly mid: number[];

  constructor(values: readonly number[]) {
    let maxVal = 0;
    for (const v of values) {
      if (!Number.isInteger(v) || v < 0) {
        throw new Error("wavelet matrix requires non-negative integers");
      }
      if (v > maxVal) maxVal = v;
    }
    let bits = 1;
    while (maxVal >> bits > 0) bits++;
    this.bits = bits;
    const zeroPrefix: Int32Array[] = [];
    const mid: number[] = [];
    let cur: number[] = Array.from(values);
    for (let level = 0; level < bits; level++) {
      const shift = bits - 1 - level;
      const prefix = new Int32Array(cur.length + 1);
      let zeros = 0;
      for (let i = 0; i < cur.length; i++) {
        if (((cur[i] >> shift) & 1) === 0) zeros++;
        prefix[i + 1] = zeros;
      }
      const zeroVals: number[] = [];
      const oneVals: number[] = [];
      for (const v of cur) {
        if (((v >> shift) & 1) === 0) zeroVals.push(v);
        else oneVals.push(v);
      }
      zeroPrefix.push(prefix);
      mid.push(zeros);
      cur = zeroVals.concat(oneVals);
    }
    this.zeroPrefix = zeroPrefix;
    this.mid = mid;
  }

  public summary(): WaveletSummary {
    const size = this.zeroPrefix.length === 0 ? 0 : this.zeroPrefix[0].length - 1;
    return { size, bits: this.bits };
  }

  public kthSmallest(left: number, right: number, k: number): number {
    if (left < 0 || right <= left || right > this.summary().size || k < 0 || k >= right - left) {
      throw new Error("invalid kth-smallest range");
    }
    let l = left;
    let r = right;
    let ans = 0;
    for (let level = 0; level < this.bits; level++) {
      const zl = this.zeroPrefix[level][l];
      const zr = this.zeroPrefix[level][r];
      const zeros = zr - zl;
      if (k < zeros) {
        l = zl;
        r = zr;
      } else {
        ans |= 1 << (this.bits - 1 - level);
        k -= zeros;
        l = this.mid[level] + (l - zl);
        r = this.mid[level] + (r - zr);
      }
    }
    return ans;
  }

  public countLess(left: number, right: number, value: number): number {
    if (left < 0 || right < left || right > this.summary().size) {
      throw new Error("invalid count range");
    }
    if (value <= 0) return 0;
    if (value >= Math.pow(2, this.bits)) return right - left;
    let l = left;
    let r = right;
    let total = 0;
    for (let level = 0; level < this.bits; level++) {
      const shift = this.bits - 1 - level;
      const zl = this.zeroPrefix[level][l];
      const zr = this.zeroPrefix[level][r];
      if (((value >> shift) & 1) === 1) {
        total += zr - zl;
        l = this.mid[level] + (l - zl);
        r = this.mid[level] + (r - zr);
      } else {
        l = zl;
        r = zr;
      }
      if (l >= r) break;
    }
    return total;
  }
}
