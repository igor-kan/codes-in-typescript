import { RangeQuery } from "./types.js";

interface IndexedQuery {
  readonly query: RangeQuery;
  readonly order: number;
}

export class MoRangeDistinct {
  private readonly values: readonly number[];
  private readonly blockSize: number;

  constructor(values: readonly number[]) {
    this.values = values;
    this.blockSize = Math.max(1, Math.floor(Math.sqrt(Math.max(1, values.length))));
  }

  public answer(queries: readonly RangeQuery[]): number[] {
    for (const q of queries) {
      if (q.l < 0 || q.r < q.l || q.r >= this.values.length) {
        throw new Error("range query out of bounds");
      }
    }
    const ordered: IndexedQuery[] = queries.map((query, order) => ({ query, order }));
    ordered.sort((a, b) => {
      const blockA = Math.floor(a.query.l / this.blockSize);
      const blockB = Math.floor(b.query.l / this.blockSize);
      if (blockA !== blockB) return blockA - blockB;
      return blockA % 2 === 0 ? a.query.r - b.query.r : b.query.r - a.query.r;
    });
    const compressed = new Map<number, number>();
    let nextId = 0;
    const ids = this.values.map((value) => {
      const present = compressed.get(value);
      if (present !== undefined) return present;
      const id = nextId++;
      compressed.set(value, id);
      return id;
    });
    const frequency = new Int32Array(nextId);
    const answers = new Array<number>(queries.length).fill(0);
    let left = 0;
    let right = -1;
    let distinct = 0;
    const add = (index: number): void => {
      const id = ids[index];
      if (frequency[id] === 0) distinct++;
      frequency[id]++;
    };
    const remove = (index: number): void => {
      const id = ids[index];
      frequency[id]--;
      if (frequency[id] === 0) distinct--;
    };
    for (const entry of ordered) {
      const target = entry.query;
      while (left > target.l) {
        left--;
        add(left);
      }
      while (right < target.r) {
        right++;
        add(right);
      }
      while (left < target.l) {
        remove(left);
        left++;
      }
      while (right > target.r) {
        remove(right);
        right--;
      }
      answers[entry.order] = distinct;
    }
    return answers;
  }
}
