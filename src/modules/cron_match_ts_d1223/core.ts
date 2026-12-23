import { CronFields } from "./types.js";

function matchField(expr: string, val: number, min: number, max: number): boolean {
  for (const part of expr.split(",")) {
    const [rangePart, stepStr] = part.split("/");
    const step = stepStr ? Number(stepStr) : 1;
    let lo = min, hi = max;
    if (rangePart !== "*") {
      const [a, b] = rangePart.split("-");
      lo = Number(a);
      hi = b !== undefined ? Number(b) : (stepStr ? max : lo);
    }
    if (val >= lo && val <= hi && (val - lo) % step === 0) return true;
  }
  return false;
}

export function cronMatches(expr: string, t: CronFields): boolean {
  const parts = expr.trim().split(/\s+/);
  if (parts.length !== 5) throw new Error("cron requires 5 fields");
  return matchField(parts[0], t.minute, 0, 59)
    && matchField(parts[1], t.hour, 0, 23)
    && matchField(parts[2], t.dom, 1, 31)
    && matchField(parts[3], t.month, 1, 12)
    && matchField(parts[4], t.dow, 0, 6);
}
