export class BloomFilter {
  private readonly words: Uint32Array;
  private readonly bits: number;
  constructor(wordCount = 16, private readonly k = 4) {
    this.words = new Uint32Array(wordCount);
    this.bits = wordCount * 32;
  }
  private hash(s: string, seed: number): number {
    let h = seed >>> 0;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h >>> 0;
  }
  add(s: string): void {
    const h1 = this.hash(s, 0x811c9dc5), h2 = this.hash(s, 0x9e3779b9) | 1;
    for (let i = 0; i < this.k; i++) {
      const bit = ((h1 + Math.imul(i, h2)) >>> 0) % this.bits;
      this.words[bit >>> 5] |= 1 << (bit & 31);
    }
  }
  mayContain(s: string): boolean {
    const h1 = this.hash(s, 0x811c9dc5), h2 = this.hash(s, 0x9e3779b9) | 1;
    for (let i = 0; i < this.k; i++) {
      const bit = ((h1 + Math.imul(i, h2)) >>> 0) % this.bits;
      if ((this.words[bit >>> 5] & (1 << (bit & 31))) === 0) return false;
    }
    return true;
  }
}
