export function computeZ(s: string): number[] {
  const n = s.length;
  const z = new Array<number>(n).fill(0);
  let l = 0, r = 0;
  for (let i = 1; i < n; i++) {
    if (i <= r) z[i] = Math.min(r - i + 1, z[i - l]);
    while (i + z[i] < n && s[z[i]] === s[i + z[i]]) z[i]++;
    if (i + z[i] - 1 > r) { l = i; r = i + z[i] - 1; }
  }
  return z;
}

export function zFindAll(text: string, pat: string): number[] {
  if (pat.length === 0) return [];
  const z = computeZ(`${pat}#${text}`);
  const m = pat.length;
  const out: number[] = [];
  for (let i = m + 1; i < z.length; i++) if (z[i] === m) out.push(i - m - 1);
  return out;
}
