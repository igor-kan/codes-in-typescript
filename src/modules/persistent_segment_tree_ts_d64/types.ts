export interface PersistentStats {
  readonly versions: number;
  readonly length: number;
  readonly nodes: number;
}

export const MODULE_SLUG = "persistent_segment_tree_ts_d64" as const;
