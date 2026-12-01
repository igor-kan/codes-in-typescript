import { Lz78Token, Lz78Stats } from "./types.js";

export function lz78Encode(input: string): Lz78Token[] {
  const dictionary = new Map<string, number>();
  const tokens: Lz78Token[] = [];
  let nextCode = 1;
  let current = "";
  for (const ch of input) {
    const candidate = current + ch;
    if (dictionary.has(candidate)) {
      current = candidate;
      continue;
    }
    const index = current === "" ? 0 : (dictionary.get(current) as number);
    tokens.push({ index, next: ch });
    dictionary.set(candidate, nextCode);
    nextCode++;
    current = "";
  }
  if (current !== "") {
    const index = dictionary.get(current) as number;
    tokens.push({ index, next: "" });
  }
  return tokens;
}

export function lz78Decode(tokens: readonly Lz78Token[]): string {
  const phrases: string[] = [];
  const pieces: string[] = [];
  for (const token of tokens) {
    if (!Number.isInteger(token.index) || token.index < 0 || token.index > phrases.length) {
      throw new Error("invalid LZ78 dictionary index");
    }
    const prefix = token.index === 0 ? "" : phrases[token.index - 1];
    const phrase = prefix + token.next;
    phrases.push(phrase);
    pieces.push(phrase);
  }
  return pieces.join("");
}

export function lz78Stats(input: string): Lz78Stats {
  return { tokens: lz78Encode(input).length, inputLength: input.length };
}
