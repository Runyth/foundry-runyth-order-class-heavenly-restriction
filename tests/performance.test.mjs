// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import assert from "node:assert/strict";
import test from "node:test";

import {
  buildActorPickerRows,
  createActorFolderChoices
} from "../scripts/actor-selection.mjs";

function instrumentedHierarchy(size) {
  let propertyReads = 0;
  const folders = [];
  const actors = [];
  for (let index = 0; index < size; index += 1) {
    const id = `folder-${index}`;
    const parent = index === 0 ? null : `folder-${Math.floor((index - 1) / 4)}`;
    folders.push({
      get id() {
        propertyReads += 1;
        return id;
      },
      get name() {
        propertyReads += 1;
        return `Folder ${String(index).padStart(4, "0")}`;
      },
      get type() {
        propertyReads += 1;
        return "Actor";
      },
      get folder() {
        propertyReads += 1;
        return parent;
      }
    });
    actors.push({
      id: `actor-${index}`,
      name: `Actor ${String(index).padStart(4, "0")}`,
      type: "character",
      folder: id,
      items: [],
      system: { details: { level: 0 } }
    });
  }
  return { folders, actors, reads: () => propertyReads };
}

test("hierarchical row construction remains near-linear for large worlds", () => {
  const fixture = instrumentedHierarchy(320);
  const rows = buildActorPickerRows(fixture.actors, fixture.folders);
  assert.equal(rows.filter((row) => row.type === "actor").length, 320);
  assert.ok(
    fixture.reads() < 25_000,
    `Picker construction performed ${fixture.reads()} folder-property reads.`
  );
});

test("folder choice construction memoizes paths instead of recomputing them in sort comparators", () => {
  const fixture = instrumentedHierarchy(320);
  const choices = createActorFolderChoices(fixture.folders, "All");
  assert.equal(Object.keys(choices).length, 321);
  assert.ok(
    fixture.reads() < 20_000,
    `Folder-choice construction performed ${fixture.reads()} folder-property reads.`
  );
});

test("cooperative chunk processing yields predictably and supports cancellation", async () => {
  const { forEachChunked } = await import("../scripts/performance.mjs");
  const visited = [];
  let yields = 0;
  const completed = await forEachChunked([1, 2, 3, 4, 5], (value) => visited.push(value), {
    chunkSize: 2,
    yieldFn: async () => {
      yields += 1;
    }
  });
  assert.equal(completed, true);
  assert.deepEqual(visited, [1, 2, 3, 4, 5]);
  assert.equal(yields, 2);

  const controller = new AbortController();
  const cancelled = await forEachChunked([1, 2, 3, 4], (value) => {
    if (value === 2) controller.abort();
  }, {
    chunkSize: 1,
    signal: controller.signal,
    yieldFn: async () => {}
  });
  assert.equal(cancelled, false);
});

test("animation-frame throttling coalesces repeated search input", async () => {
  const { createAnimationFrameThrottle } = await import("../scripts/performance.mjs");
  const originalRequest = globalThis.requestAnimationFrame;
  const originalCancel = globalThis.cancelAnimationFrame;
  let scheduled = null;
  globalThis.requestAnimationFrame = (callback) => {
    scheduled = callback;
    return 7;
  };
  globalThis.cancelAnimationFrame = () => {
    scheduled = null;
  };
  try {
    const calls = [];
    const throttled = createAnimationFrameThrottle((value) => calls.push(value));
    throttled("first");
    throttled("latest");
    assert.equal(calls.length, 0);
    scheduled();
    assert.deepEqual(calls, ["latest"]);
  } finally {
    globalThis.requestAnimationFrame = originalRequest;
    globalThis.cancelAnimationFrame = originalCancel;
  }
});
