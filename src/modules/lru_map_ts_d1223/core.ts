export class LruCache<V> {
  private readonly store = new Map<string, V>();
  constructor(private readonly capacity: number) {}
  get(key: string): V | undefined {
    if (!this.store.has(key)) return undefined;
    const val = this.store.get(key)!;
    this.store.delete(key);
    this.store.set(key, val);
    return val;
  }
  set(key: string, value: V): void {
    if (this.store.has(key)) this.store.delete(key);
    else if (this.store.size >= this.capacity) {
      const oldest = this.store.keys().next().value;
      if (oldest !== undefined) this.store.delete(oldest);
    }
    this.store.set(key, value);
  }
  size(): number { return this.store.size; }
}
