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
