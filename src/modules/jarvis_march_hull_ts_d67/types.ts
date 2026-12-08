export interface Point2D {
  readonly x: number;
  readonly y: number;
}

export interface HullResult {
  readonly hull: readonly number[];
  readonly area2: number;
}

export const MODULE_SLUG = "jarvis_march_hull_ts_d67" as const;
