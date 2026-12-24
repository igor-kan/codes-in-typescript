export function kmpFindAll(text: string, pat: string): number[] {
  const m = pat.length;
  if (m === 0) return [];
  const pi = new Int32Array(m);
  for (let i = 1; i < m; i++) {
    let j = pi[i - 1];
    while (j > 0 && pat[i] !== pat[j]) j = pi[j - 1];
    if (pat[i] === pat[j]) j++;
    pi[i] = j;
  }
  const hits: number[] = [];
  let j = 0;
  for (let i = 0; i < text.length; i++) {
    while (j > 0 && text[i] !== pat[j]) j = pi[j - 1];
    if (text[i] === pat[j]) j++;
    if (j === m) { hits.push(i - m + 1); j = pi[j - 1]; }
  }
  return hits;
}
