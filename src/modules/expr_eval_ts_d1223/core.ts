export function evaluateArithmetic(src: string): number {
  const s = src.replace(/\s+/g, "");
  let pos = 0;
  const parseExpr = (): number => {
    let val = parseTerm();
    while (pos < s.length && (s[pos] === "+" || s[pos] === "-")) {
      const op = s[pos++];
      val = op === "+" ? val + parseTerm() : val - parseTerm();
    }
    return val;
  };
  const parseTerm = (): number => {
    let val = parseFactor();
    while (pos < s.length && (s[pos] === "*" || s[pos] === "/")) {
      const op = s[pos++];
      const rhs = parseFactor();
      val = op === "*" ? val * rhs : val / rhs;
    }
    return val;
  };
  const parseFactor = (): number => {
    if (s[pos] === "-") { pos++; return -parseFactor(); }
    if (s[pos] === "(") {
      pos++;
      const v = parseExpr();
      if (s[pos++] !== ")") throw new Error("missing ')'");
      return v;
    }
    const start = pos;
    while (pos < s.length && ((s[pos] >= "0" && s[pos] <= "9") || s[pos] === ".")) pos++;
    if (start === pos) throw new Error(`unexpected token at ${pos}`);
    return Number(s.slice(start, pos));
  };
  const out = parseExpr();
  if (pos !== s.length) throw new Error("trailing tokens");
  return out;
}
