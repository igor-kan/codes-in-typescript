import { Job, ScheduleResult } from "./types.js";

export function weightedIntervalSchedule(jobs: readonly Job[]): ScheduleResult {
  for (const job of jobs) {
    if (
      !Number.isFinite(job.start) ||
      !Number.isFinite(job.end) ||
      !Number.isFinite(job.weight)
    ) {
      throw new Error("job fields must be finite");
    }
    if (job.end <= job.start) {
      throw new Error("job end must be strictly after start");
    }
  }
  const order: number[] = [];
  for (let i = 0; i < jobs.length; i++) order.push(i);
  order.sort(
    (a, b) => jobs[a].end - jobs[b].end || jobs[a].start - jobs[b].start,
  );
  const n = order.length;
  const previous = new Int32Array(n).fill(-1);
  for (let i = 0; i < n; i++) {
    const start = jobs[order[i]].start;
    let lo = 0;
    let hi = i - 1;
    let found = -1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (jobs[order[mid]].end <= start) {
        found = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    previous[i] = found;
  }
  const dp = new Float64Array(n + 1);
  const take = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const inclusive = jobs[order[i]].weight + dp[previous[i] + 1];
    const exclusive = dp[i];
    if (inclusive >= exclusive) {
      dp[i + 1] = inclusive;
      take[i] = 1;
    } else {
      dp[i + 1] = exclusive;
    }
  }
  const chosen: number[] = [];
  let cursor = n - 1;
  while (cursor >= 0) {
    if (take[cursor] === 1) {
      chosen.push(order[cursor]);
      cursor = previous[cursor];
    } else {
      cursor--;
    }
  }
  chosen.sort(
    (a, b) => jobs[a].start - jobs[b].start || jobs[a].end - jobs[b].end,
  );
  return { weight: dp[n], jobs: chosen };
}
