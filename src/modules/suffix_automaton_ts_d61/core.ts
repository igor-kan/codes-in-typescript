import { SamStats } from "./types.js";

export class SuffixAutomaton {
  private readonly len: number[] = [0];
  private readonly link: number[] = [-1];
  private readonly next: Int32Array[] = [new Int32Array(26).fill(-1)];
  private last = 0;

  constructor(private readonly text: string) {
    for (let i = 0; i < text.length; i++) {
      this.extend(text.charCodeAt(i) - 97);
    }
  }

  private extend(c: number): void {
    const cur = this.len.length;
    this.len.push(this.len[this.last] + 1);
    this.link.push(0);
    this.next.push(new Int32Array(26).fill(-1));
    let p = this.last;
    while (p !== -1 && this.next[p][c] === -1) {
      this.next[p][c] = cur;
      p = this.link[p];
    }
    if (p === -1) {
      this.link[cur] = 0;
    } else {
      const q = this.next[p][c];
      if (this.len[p] + 1 === this.len[q]) {
        this.link[cur] = q;
      } else {
        const clone = this.len.length;
        this.len.push(this.len[p] + 1);
        this.link.push(this.link[q]);
        this.next.push(this.next[q].slice());
        while (p !== -1 && this.next[p][c] === q) {
          this.next[p][c] = clone;
          p = this.link[p];
        }
        this.link[q] = clone;
        this.link[cur] = clone;
      }
    }
    this.last = cur;
  }

  private occurrenceCounts(): Int32Array {
    const size = this.len.length;
    const cnt = new Int32Array(size);
    let state = 0;
    for (let i = 0; i < this.text.length; i++) {
      state = this.next[state][this.text.charCodeAt(i) - 97];
      cnt[state]++;
    }
    const order = Array.from({ length: size }, (_, i) => i);
    order.sort((a, b) => this.len[b] - this.len[a]);
    for (const v of order) {
      const p = this.link[v];
      if (p >= 0) cnt[p] += cnt[v];
    }
    return cnt;
  }

  public distinctSubstrings(): number {
    let total = 0;
    for (let v = 1; v < this.len.length; v++) {
      total += this.len[v] - this.len[this.link[v]];
    }
    return total;
  }

  public occurrences(pattern: string): number {
    let state = 0;
    for (let i = 0; i < pattern.length; i++) {
      const nx = this.next[state][pattern.charCodeAt(i) - 97];
      if (nx === -1) return 0;
      state = nx;
    }
    return this.occurrenceCounts()[state];
  }

  public stats(): SamStats {
    return { states: this.len.length, distinct: this.distinctSubstrings() };
  }
}
