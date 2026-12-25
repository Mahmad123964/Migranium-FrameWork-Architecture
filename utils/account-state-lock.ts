/**
 * A simple async mutex used by fixtures when several tests share one seeded account: most tests
 * only read its state ('shared', run concurrently), but a few change it and need to run alone
 * ('exclusive', waits for running tests, then blocks new ones until it finishes).
 */

const activeShared = new Set<string>();
let exclusiveWaiting = false;
let exclusiveHolding = false;
const waiters: Array<() => void> = [];

function notifyNext(): void {
  const next = waiters.shift();
  if (next) next();
}

export async function acquireShared(id: string): Promise<void> {
  while (exclusiveWaiting || exclusiveHolding) {
    await new Promise<void>((resolve) => waiters.push(resolve));
  }
  activeShared.add(id);
}

export function releaseShared(id: string): void {
  activeShared.delete(id);
  if (activeShared.size === 0) notifyNext();
}

export async function acquireExclusive(): Promise<void> {
  exclusiveWaiting = true;
  while (activeShared.size > 0) {
    await new Promise<void>((resolve) => waiters.push(resolve));
  }
  exclusiveWaiting = false;
  exclusiveHolding = true;
}

export function releaseExclusive(): void {
  exclusiveHolding = false;
  while (waiters.length > 0) notifyNext();
}
