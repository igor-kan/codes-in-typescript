export interface FlowSpec {
  readonly vertices: number;
  readonly source: number;
  readonly sink: number;
}

export interface FlowResult {
  readonly maxFlow: number;
  readonly source: number;
  readonly sink: number;
}

export const MODULE_SLUG = "push_relabel_maxflow_ts_d66" as const;
