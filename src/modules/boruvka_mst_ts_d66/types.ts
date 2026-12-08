export interface MstEdge {
  readonly u: number;
  readonly v: number;
  readonly weight: number;
}

export interface BoruvkaResult {
  readonly weight: number;
  readonly edges: readonly MstEdge[];
  readonly components: number;
}

export const MODULE_SLUG = "boruvka_mst_ts_d66" as const;
