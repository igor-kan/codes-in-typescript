export interface TspResult {
  readonly cost: number;
  readonly tour: readonly number[];
}

export const MODULE_SLUG = "held_karp_tsp_ts_d66" as const;
