const DIGITS = "0123456789abcdefghijklmnopqrstuvwxyz";

export function encodeBase36(value: number): string {
  if (!Number.isSafeInteger(value)) {
    throw new Error("value must be a safe integer");
  }
  if (value === 0) return "0";
  const negative = value < 0;
  let n = Math.abs(value);
  let out = "";
  while (n > 0) {
    const rem = n % 36;
    out = DIGITS.charAt(rem) + out;
    n = Math.floor(n / 36);
  }
  return negative ? "-" + out : out;
}

export function decodeBase36(text: string): number {
  if (text.length === 0) {
    throw new Error("empty base36 string");
  }
  let negative = false;
  let start = 0;
  if (text.charAt(0) === "-") {
    negative = true;
    start = 1;
  }
  if (start >= text.length) {
    throw new Error("missing base36 digits");
  }
  let result = 0;
  for (let i = start; i < text.length; i++) {
    const code = text.charCodeAt(i);
    let d = -1;
    if (code >= 48 && code <= 57) d = code - 48;
    else if (code >= 97 && code <= 122) d = code - 87;
    else if (code >= 65 && code <= 90) d = code - 55;
    else throw new Error("invalid base36 digit");
    result = result * 36 + d;
    if (!Number.isSafeInteger(result)) {
      throw new Error("base36 value overflow");
    }
  }
  return negative ? -result : result;
}
