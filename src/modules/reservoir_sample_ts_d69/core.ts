import { SampleResult } from "./types.js";

export function reservoirSample(values: readonly number[], k: number, seed: number): SampleResult {
  if (k < 0) throw new Error("negative reservoir size");
  const sample: number[] = [];
  let state = seed >>> 0;
  const next = (): number => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state;
  };
  for (let i = 0; i < values.length; i++) {
    if (i < k) {
      sample.push(values[i]);
    } else {
      const slot = next() % (i + 1);
      if (slot < k) sample[slot] = values[i];
    }
  }
  return { sample, seen: values.length };
}
