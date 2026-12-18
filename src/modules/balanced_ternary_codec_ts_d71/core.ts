export function encodeBalancedTernary(value: number): string {
  if (!Number.isSafeInteger(value)) {
    throw new Error("value must be a safe integer");
  }
  if (value === 0) return "0";
  let n = value;
  let out = "";
  while (n !== 0) {
    let rem = n % 3;
    n = (n - rem) / 3;
    if (rem === 2) {
      rem = -1;
      n += 1;
    } else if (rem === -2) {
      rem = 1;
      n -= 1;
    }
    const ch = rem === -1 ? "T" : rem === 0 ? "0" : "1";
    out = ch + out;
  }
  return out;
}

export function decodeBalancedTernary(text: string): number {
  if (text.length === 0) {
    throw new Error("empty balanced ternary string");
  }
  let result = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text.charAt(i);
    let digit = 0;
    if (ch === "T") digit = -1;
    else if (ch === "0") digit = 0;
    else if (ch === "1") digit = 1;
    else throw new Error("invalid balanced ternary digit");
    result = result * 3 + digit;
    if (!Number.isSafeInteger(result)) {
      throw new Error("balanced ternary value overflow");
    }
  }
  return result;
}
