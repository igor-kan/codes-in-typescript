export interface MinHashSignature {
  readonly hashes: readonly number[];
  readonly k: number;
}

export const MODULE_SLUG = "minhash_signature_ts_d73" as const;
