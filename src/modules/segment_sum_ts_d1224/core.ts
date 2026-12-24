export class SegmentSumTree {
  private readonly sz: number;
  private readonly tree: Float64Array;
  constructor(values: readonly number[]) {
    let p = 1;
    while (p < values.length) p <<= 1;
    this.sz = p;
    this.tree = new Float64Array(2 * p);
    for (let i = 0; i < values.length; i++) this.tree[p + i] = values[i];
    for (let i = p - 1; i >= 1; i--) this.tree[i] = this.tree[i << 1] + this.tree[(i << 1) | 1];
  }
  set(idx: number, val: number): void {
    let i = this.sz + idx;
    this.tree[i] = val;
    for (i >>= 1; i >= 1; i >>= 1) this.tree[i] = this.tree[i << 1] + this.tree[(i << 1) | 1];
  }
  querySum(l: number, r: number): number {
    let L = l + this.sz, R = r + this.sz, sum = 0;
    while (L < R) {
      if ((L & 1) === 1) sum += this.tree[L++];
      if ((R & 1) === 1) sum += this.tree[--R];
      L >>= 1; R >>= 1;
    }
    return sum;
  }
}
