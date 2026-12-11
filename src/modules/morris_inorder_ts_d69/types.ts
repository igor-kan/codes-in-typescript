export interface TreeNodeLike {
  readonly value: number;
  left: TreeNodeLike | null;
  right: TreeNodeLike | null;
}

export interface TraversalSummary {
  readonly values: readonly number[];
  readonly rotations: number;
}

export const MODULE_SLUG = "morris_inorder_ts_d69" as const;
