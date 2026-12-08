export interface WeightedEdge {
  readonly from: number;
  readonly to: number;
  readonly weight: number;
}

export interface ShortestPaths {
  readonly dist: readonly number[];
  readonly negativeCycle: boolean;
}

export const MODULE_SLUG = "bellman_ford_shortest_path_ts_d67" as const;
