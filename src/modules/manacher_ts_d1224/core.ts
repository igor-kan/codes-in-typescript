export function longestPalindrome(s: string): string {
  const n = s.length;
  if (n === 0) return "";
  const d1 = new Int32Array(n), d2 = new Int32Array(n);
  let l = 0, r = -1, bst = 0, bln = 1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++;
    d1[i] = k--;
    if (2 * d1[i] - 1 > bln) { bln = 2 * d1[i] - 1; bst = i - d1[i] + 1; }
    if (i + k > r) { l = i - k; r = i + k; }
  }
  l = 0; r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] === s[i + k]) k++;
    d2[i] = k--;
    if (2 * d2[i] > bln) { bln = 2 * d2[i]; bst = i - d2[i]; }
    if (i + k > r) { l = i - k - 1; r = i + k; }
  }
  return s.slice(bst, bst + bln);
}
