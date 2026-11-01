// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
export function yieldToMainThread() {
  if (typeof globalThis.scheduler?.yield === "function") return globalThis.scheduler.yield();
  return new Promise((resolve) => {
    const schedule = globalThis.requestAnimationFrame
      ? (callback) => globalThis.requestAnimationFrame(() => callback())
      : (callback) => globalThis.setTimeout(callback, 0);
    schedule(resolve);
  });
}

export async function forEachChunked(entries, visitor, options = {}) {
  const chunkSize = Math.max(1, Number(options.chunkSize) || 100);
  const signal = options.signal;
  const yieldFn = options.yieldFn ?? yieldToMainThread;
  for (let index = 0; index < entries.length; index += 1) {
    if (signal?.aborted) return false;
    visitor(entries[index], index);
    if ((index + 1) % chunkSize === 0 && index + 1 < entries.length) await yieldFn();
  }
  return !signal?.aborted;
}

export function createAnimationFrameThrottle(callback) {
  let frameId = null;
  let latestArguments = [];
  const invoke = () => {
    frameId = null;
    callback(...latestArguments);
  };
  const throttled = (...args) => {
    latestArguments = args;
    if (frameId !== null) return;
    if (globalThis.requestAnimationFrame) frameId = globalThis.requestAnimationFrame(invoke);
    else frameId = globalThis.setTimeout(invoke, 0);
  };
  throttled.cancel = () => {
    if (frameId === null) return;
    if (globalThis.cancelAnimationFrame) globalThis.cancelAnimationFrame(frameId);
    else globalThis.clearTimeout(frameId);
    frameId = null;
  };
  return throttled;
}

export function scheduleIdleTask(callback, options = {}) {
  const timeout = Math.max(0, Number(options.timeout) || 500);
  if (globalThis.requestIdleCallback) {
    const id = globalThis.requestIdleCallback(callback, { timeout });
    return () => globalThis.cancelIdleCallback?.(id);
  }
  const id = globalThis.setTimeout(callback, Math.min(timeout, 50));
  return () => globalThis.clearTimeout(id);
}
