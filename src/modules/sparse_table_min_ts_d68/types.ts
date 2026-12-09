export interface SparseTableDesc {
  readonly log: Int32Array;
  readonly levels: readonly Int32Array[];
}

export const MODULE_SLUG = "sparse_table_min_ts_d68" as const;
