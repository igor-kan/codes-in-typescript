import { CrcDigest } from "./types.js";

let cachedTable: Uint32Array | null = null;

function crcTable(): Uint32Array {
  if (cachedTable !== null) return cachedTable;
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) !== 0 ? (0xedb88320 ^ (c >>> 1)) >>> 0 : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  cachedTable = table;
  return table;
}

export function crc32(bytes: readonly number[], seed = 0): number {
  if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff) {
    throw new Error("seed must be an unsigned 32-bit integer");
  }
  const table = crcTable();
  let crc = (seed ^ 0xffffffff) >>> 0;
  for (const b of bytes) {
    if (!Number.isInteger(b) || b < 0 || b > 255) {
      throw new Error("byte must be an unsigned 8-bit integer");
    }
    crc = ((crc >>> 8) ^ table[(crc ^ b) & 0xff]) >>> 0;
  }
  return (crc ^ 0xffffffff) >>> 0;
}

export function crc32Text(text: string): number {
  const bytes: number[] = [];
  for (let i = 0; i < text.length; i++) {
    bytes.push(text.charCodeAt(i) & 0xff);
  }
  return crc32(bytes);
}

export function crc32Digest(text: string): CrcDigest {
  const value = crc32Text(text);
  return { value, hex: value.toString(16).padStart(8, "0") };
}
