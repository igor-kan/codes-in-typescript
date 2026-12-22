import { DecodedVarint, DecodedSigned } from "./types.js";

const INT32_MIN = -2147483648;
const INT32_MAX = 2147483647;

export function zigzagEncode(value: number): number {
  if (!Number.isInteger(value) || value < INT32_MIN || value > INT32_MAX) {
    throw new Error("value must be a signed 32-bit integer");
  }
  return ((value << 1) ^ (value >> 31)) >>> 0;
}

export function zigzagDecode(encoded: number): number {
  if (!Number.isInteger(encoded) || encoded < 0 || encoded > 0xffffffff) {
    throw new Error("encoded value must be an unsigned 32-bit integer");
  }
  return (encoded >>> 1) ^ -(encoded & 1);
}

export function encodeVarint(value: number): number[] {
  if (!Number.isInteger(value) || value < 0 || value > 0xffffffff) {
    throw new Error("varint input must be an unsigned 32-bit integer");
  }
  const out: number[] = [];
  let v = value >>> 0;
  while (v >= 0x80) {
    out.push((v & 0x7f) | 0x80);
    v >>>= 7;
  }
  out.push(v);
  return out;
}

export function decodeVarint(bytes: readonly number[]): DecodedVarint {
  if (bytes.length === 0) {
    throw new Error("varint byte array must not be empty");
  }
  let result = 0;
  let shift = 0;
  for (let i = 0; i < bytes.length; i++) {
    const b = bytes[i];
    if (!Number.isInteger(b) || b < 0 || b > 255) {
      throw new Error("byte must be an unsigned 8-bit integer");
    }
    if (i === 4 && (b & 0xf0) !== 0) {
      throw new Error("varint exceeds 32-bit range");
    }
    result = (result | ((b & 0x7f) << shift)) >>> 0;
    if ((b & 0x80) === 0) {
      if (i > 0 && b === 0) {
        throw new Error("non-canonical varint encoding");
      }
      return { value: result, length: i + 1 };
    }
    shift += 7;
    if (i >= 4) {
      throw new Error("varint is too long");
    }
  }
  throw new Error("truncated varint");
}

export function encodeSigned(value: number): number[] {
  return encodeVarint(zigzagEncode(value));
}

export function decodeSigned(bytes: readonly number[]): DecodedSigned {
  const decoded = decodeVarint(bytes);
  return { value: zigzagDecode(decoded.value), length: decoded.length };
}
