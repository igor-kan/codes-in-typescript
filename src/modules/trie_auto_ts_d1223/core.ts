class TNode {
  readonly ch = new Map<string, TNode>();
  prefixCount = 0;
  isEnd = false;
}

export class PrefixTrie {
  private readonly root = new TNode();
  insert(word: string): void {
    if (this.contains(word)) return;
    let cur = this.root; cur.prefixCount++;
    for (const ch of word) {
      let nxt = cur.ch.get(ch);
      if (!nxt) { nxt = new TNode(); cur.ch.set(ch, nxt); }
      cur = nxt; cur.prefixCount++;
    }
    cur.isEnd = true;
  }
  contains(word: string): boolean {
    let cur = this.root;
    for (const ch of word) {
      const nxt = cur.ch.get(ch);
      if (!nxt) return false;
      cur = nxt;
    }
    return cur.isEnd;
  }
  countPrefix(pfx: string): number {
    let cur = this.root;
    for (const ch of pfx) {
      const nxt = cur.ch.get(ch);
      if (!nxt) return 0;
      cur = nxt;
    }
    return cur.prefixCount;
  }
}
