export interface CritbitNode {
  readonly p: number;
  left: number;
  right: number;
  readonly key: string;
  readonly leaf: boolean;
}

export const MODULE_SLUG = "critbit_tree_ts_d72" as const;
