export interface Job {
  readonly start: number;
  readonly end: number;
  readonly weight: number;
}

export interface ScheduleResult {
  readonly weight: number;
  readonly jobs: readonly number[];
}

export const MODULE_SLUG = "weighted_interval_scheduling_ts_d67" as const;
