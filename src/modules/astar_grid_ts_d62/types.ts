export interface GridPoint {
  readonly row: number;
  readonly col: number;
}

export interface PathResult {
  readonly cost: number;
  readonly path: GridPoint[];
}

export const MODULE_SLUG = "astar_grid_ts_d62" as const;
