export interface EulerResult {
  readonly circuit: readonly number[];
  readonly edges: number;
  readonly ok: boolean;
}

export const MODULE_SLUG = "hierholzer_euler_circuit_ts_d67" as const;
