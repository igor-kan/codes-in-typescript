export interface Point2D {
  readonly x: number;
  readonly y: number;
}

export interface ClosestPairResult {
  readonly distance: number;
  readonly left: number;
  readonly right: number;
}

export const MODULE_SLUG = "closest_pair_ts_d66" as const;
