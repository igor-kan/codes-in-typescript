import { PartitionBounds } from "./types.js";

export function dutchPartition(values: number[], pivot: number): PartitionBounds {
  let low = 0;
  let mid = 0;
  let high = values.length;
  while (mid < high) {
    const current = values[mid];
    if (current < pivot) {
      values[mid] = values[low];
      values[low] = current;
      low++;
      mid++;
    } else if (current > pivot) {
      high--;
      values[mid] = values[high];
      values[high] = current;
    } else {
      mid++;
    }
  }
  return { low, high };
}
