import { XorTrieStats } from "./types.js";

export class XorBinaryTrie {
  private readonly bits: number;
  private readonly childZero: number[] = [-1];
  private readonly childOne: number[] = [-1];
  private stored = 0;

  constructor(values: readonly number[]) {
    let maxValue = 0;
    for (const value of values) {
      if (!Number.isInteger(value) || value < 0) {
        throw new Error("trie requires non-negative integers");
      }
      if (value > maxValue) maxValue = value;
    }
    let bits = 1;
    while (maxValue >> bits > 0) bits++;
    this.bits = bits;
    for (const value of values) this.insert(value);
  }

  private insert(value: number): void {
    let node = 0;
    for (let level = this.bits - 1; level >= 0; level--) {
      const bit = (value >> level) & 1;
      const table = bit === 0 ? this.childZero : this.childOne;
      let next = table[node];
      if (next === -1) {
        next = this.childZero.length;
        this.childZero.push(-1);
        this.childOne.push(-1);
        table[node] = next;
      }
      node = next;
    }
    this.stored++;
  }

  public maxXorWith(query: number): number {
    if (!Number.isInteger(query) || query < 0) {
      throw new Error("query must be a non-negative integer");
    }
    if (this.stored === 0) {
      throw new Error("trie is empty");
    }
    const span = Math.pow(2, this.bits);
    let node = 0;
    let answer = Math.floor(query / span) * span;
    for (let level = this.bits - 1; level >= 0; level--) {
      const bit = (query >> level) & 1;
      const wanted = bit ^ 1;
      const preferTable = wanted === 0 ? this.childZero : this.childOne;
      const fallbackTable = wanted === 0 ? this.childOne : this.childZero;
      const preferred = preferTable[node];
      if (preferred !== -1) {
        answer += 1 << level;
        node = preferred;
      } else {
        node = fallbackTable[node];
      }
    }
    return answer;
  }

  public maxPairXor(): number {
    if (this.stored < 2) return 0;
    const values: number[] = [];
    const walk = (node: number, value: number, level: number): void => {
      if (level < 0) {
        values.push(value);
        return;
      }
      const zero = this.childZero[node];
      const one = this.childOne[node];
      if (zero !== -1) walk(zero, value, level - 1);
      if (one !== -1) walk(one, value | (1 << level), level - 1);
    };
    walk(0, 0, this.bits - 1);
    let best = 0;
    for (let i = 0; i < values.length; i++) {
      for (let j = i + 1; j < values.length; j++) {
        const candidate = (values[i] ^ values[j]) >>> 0;
        if (candidate > best) best = candidate;
      }
    }
    return best;
  }

  public summary(): XorTrieStats {
    return { size: this.stored, bits: this.bits };
  }
}
