export interface MatchingResult {
  readonly size: number;
  readonly matchLeft: Int32Array;
  readonly matchRight: Int32Array;
}

export const MODULE_SLUG = "hopcroft_karp_ts_d62" as const;
