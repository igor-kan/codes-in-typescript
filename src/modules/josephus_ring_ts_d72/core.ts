import { JosephusRound } from "./types.js";

export function josephusSurvivor(n: number, k: number): number {
  if (!Number.isInteger(n) || n < 1) {
    throw new Error("n must be a positive integer");
  }
  if (!Number.isInteger(k) || k < 1) {
    throw new Error("k must be a positive integer");
  }
  let survivor = 0;
  for (let size = 2; size <= n; size++) {
    survivor = (survivor + k) % size;
  }
  return survivor + 1;
}

export function josephusEliminationOrder(n: number, k: number): number[] {
  if (!Number.isInteger(n) || n < 1) {
    throw new Error("n must be a positive integer");
  }
  if (!Number.isInteger(k) || k < 1) {
    throw new Error("k must be a positive integer");
  }
  const ring: number[] = [];
  for (let i = 1; i <= n; i++) ring.push(i);
  const order: number[] = [];
  let index = 0;
  while (ring.length > 0) {
    const len = ring.length;
    index = (index + ((k - 1) % len)) % len;
    order.push(ring[index]);
    ring.splice(index, 1);
  }
  return order;
}

export function josephusRound(n: number, k: number): JosephusRound {
  const survivor = josephusSurvivor(n, k);
  const eliminationOrder = josephusEliminationOrder(n, k);
  if (eliminationOrder[eliminationOrder.length - 1] !== survivor) {
    throw new Error("survivor mismatch with simulation");
  }
  return { n, k, survivor, eliminationOrder };
}
