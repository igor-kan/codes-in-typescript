import { CodecInfo } from "./types.js";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

const REVERSE = (() => {
  const table = new Int16Array(128).fill(-1);
  for (let i = 0; i < ALPHABET.length; i++) {
    table[ALPHABET.charCodeAt(i)] = i;
  }
  return table;
})();

function charValue(code: number): number {
  if (code < 0 || code >= 128) return -1;
  return REVERSE[code];
}

export function base64UrlInfo(): CodecInfo {
  return { alphabet: ALPHABET, padding: false };
}

export function encodeBase64Url(bytes: readonly number[]): string {
  for (const b of bytes) {
    if (!Number.isInteger(b) || b < 0 || b > 255) {
      throw new Error("byte must be an unsigned 8-bit integer");
    }
  }
  let out = "";
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i];
    const has1 = i + 1 < bytes.length;
    const has2 = i + 2 < bytes.length;
    const b1 = has1 ? bytes[i + 1] : 0;
    const b2 = has2 ? bytes[i + 2] : 0;
    const triple = (b0 << 16) | (b1 << 8) | b2;
    out += ALPHABET.charAt((triple >> 18) & 0x3f);
    out += ALPHABET.charAt((triple >> 12) & 0x3f);
    if (has1) out += ALPHABET.charAt((triple >> 6) & 0x3f);
    if (has2) out += ALPHABET.charAt(triple & 0x3f);
  }
  return out;
}

export function decodeBase64Url(text: string): number[] {
  const n = text.length;
  if (n % 4 === 1) {
    throw new Error("invalid base64url length");
  }
  const out: number[] = [];
  for (let i = 0; i < n; i += 4) {
    const remaining = Math.min(4, n - i);
    const vals: number[] = [];
    for (let j = 0; j < remaining; j++) {
      const v = charValue(text.charCodeAt(i + j));
      if (v < 0) {
        throw new Error("invalid base64url character");
      }
      vals.push(v);
    }
    const c0 = vals[0];
    const c1 = vals[1];
    if (remaining === 2) {
      if ((c1 & 0x0f) !== 0) {
        throw new Error("non-canonical trailing bits");
      }
      out.push(((c0 << 2) | (c1 >> 4)) & 0xff);
    } else if (remaining === 3) {
      const c2 = vals[2];
      if ((c2 & 0x03) !== 0) {
        throw new Error("non-canonical trailing bits");
      }
      out.push(((c0 << 2) | (c1 >> 4)) & 0xff);
      out.push(((c1 << 4) | (c2 >> 2)) & 0xff);
    } else {
      const c2 = vals[2];
      const c3 = vals[3];
      out.push(((c0 << 2) | (c1 >> 4)) & 0xff);
      out.push(((c1 << 4) | (c2 >> 2)) & 0xff);
      out.push(((c2 << 6) | c3) & 0xff);
    }
  }
  return out;
}
