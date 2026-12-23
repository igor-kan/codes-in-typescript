export interface SemVer {
  readonly major: number;
  readonly minor: number;
  readonly patch: number;
  readonly pre: readonly string[];
}

export const MODULE_SLUG = "semver_cmp_ts_d1223" as const;
