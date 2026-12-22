export interface JosephusRound {
  readonly n: number;
  readonly k: number;
  readonly survivor: number;
  readonly eliminationOrder: readonly number[];
}

export const MODULE_SLUG = "josephus_ring_ts_d72" as const;
