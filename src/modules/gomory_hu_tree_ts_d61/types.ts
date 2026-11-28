export interface GhEdge {
  readonly u: number;
  readonly v: number;
  readonly cap: number;
}

export interface GhTreeEdge {
  readonly u: number;
  readonly v: number;
  readonly cut: number;
}

export interface GhTree {
  readonly edges: readonly GhTreeEdge[];
}

export const MODULE_SLUG = "gomory_hu_tree_ts_d61" as const;
