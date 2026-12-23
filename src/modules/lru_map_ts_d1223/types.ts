export interface CacheEntry<V> {
  readonly key: string;
  readonly value: V;
}

export const MODULE_SLUG = "lru_map_ts_d1223" as const;
