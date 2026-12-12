export interface EditDistanceResult {
  readonly distance: number;
  readonly n: number;
  readonly m: number;
}

export const MODULE_SLUG = "levenshtein_distance_ts_d70" as const;
