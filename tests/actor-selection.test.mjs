// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import assert from "node:assert/strict";
import test from "node:test";

import {
  buildActorPickerRows,
  filterActorsForPicker,
  getActorClassProfile,
  getClassIdentifier
} from "../scripts/actor-selection.mjs";

function classItem({ name, identifier, systemIdentifier, levels }) {
  return {
    type: "class",
    name,
    identifier,
    system: {
      identifier: systemIdentifier,
      levels
    }
  };
}

function actor({ id, name, folder = null, classes = [], totalLevel }) {
  return {
    id,
    name,
    type: "character",
    isOwner: true,
    folder,
    items: classes,
    system: { details: { level: totalLevel } }
  };
}

const folders = [
  { id: "heroes", name: "Heroes", type: "Actor", folder: null },
  { id: "party", name: "Party", type: "Actor", folder: { id: "heroes" } },
  { id: "familiars", name: "Familiars", type: "Actor", folder: "party" },
  { id: "villains", name: "Villains", type: "Actor", folder: null }
];

const actors = [
  actor({
    id: "fighter",
    name: "Aster",
    folder: { id: "party" },
    totalLevel: 7,
    classes: [classItem({ name: "Fighter", identifier: "fighter", levels: 7 })]
  }),
  actor({
    id: "multiclass",
    name: "Bryn",
    folder: "party",
    totalLevel: 9,
    classes: [
      classItem({ name: "Fighter", identifier: "fighter", levels: 5 }),
      classItem({ name: "Rogue", identifier: "rogue", levels: 4 })
    ]
  }),
  actor({
    id: "wizard",
    name: "Cyril",
    folder: "heroes",
    totalLevel: 8,
    classes: [classItem({ name: "Wizard", identifier: "wizard", levels: 8 })]
  }),
  actor({
    id: "familiar",
    name: "Dusk Familiar",
    folder: "familiars",
    totalLevel: 1,
    classes: []
  }),
  actor({
    id: "villain",
    name: "Eris",
    folder: "villains",
    totalLevel: 12,
    classes: [classItem({ name: "Fighter", systemIdentifier: "fighter", levels: 12 })]
  })
];

test("class identity prefers the public dnd5e identifier and retains safe fallbacks", () => {
  assert.equal(getClassIdentifier(classItem({ name: "Localized Warrior", identifier: "fighter", levels: 6 })), "fighter");
  assert.equal(getClassIdentifier(classItem({ name: "Fighter", systemIdentifier: "fighter", levels: 6 })), "fighter");
  assert.equal(getClassIdentifier(classItem({ name: "Fighter", levels: 6 })), "fighter");
});

test("actor class profiles expose real classes, total level, and Fighter level", () => {
  assert.deepEqual(getActorClassProfile(actors[1]), {
    classes: [
      { identifier: "fighter", name: "Fighter", level: 5 },
      { identifier: "rogue", name: "Rogue", level: 4 }
    ],
    classSummary: "Fighter 5 / Rogue 4",
    fighterLevel: 5,
    totalLevel: 9
  });
  assert.deepEqual(getActorClassProfile(actors[2]), {
    classes: [{ identifier: "wizard", name: "Wizard", level: 8 }],
    classSummary: "Wizard 8",
    fighterLevel: 0,
    totalLevel: 8
  });
});

test("hierarchical picker filtering supports regex, folder scope, and recursion", () => {
  const recursive = filterActorsForPicker(actors, folders, {
    folderId: "heroes",
    recursive: true,
    nameRegex: "^(Aster|Bryn|Dusk)"
  });
  assert.deepEqual(recursive.actors.map((entry) => entry.id), ["fighter", "multiclass", "familiar"]);
  assert.equal(recursive.regexError, null);

  const directOnly = filterActorsForPicker(actors, folders, {
    folderId: "party",
    recursive: false,
    nameRegex: ""
  });
  assert.deepEqual(directOnly.actors.map((entry) => entry.id), ["fighter", "multiclass"]);
});

test("invalid regex is reported without crashing and a deleted folder fails closed", () => {
  const invalidRegex = filterActorsForPicker(actors, folders, {
    folderId: "",
    recursive: true,
    nameRegex: "["
  });
  assert.equal(invalidRegex.actors.length, actors.length);
  assert.match(invalidRegex.regexError, /Invalid regular expression/i);

  const missingFolder = filterActorsForPicker(actors, folders, {
    folderId: "deleted-folder",
    recursive: true,
    nameRegex: ""
  });
  assert.deepEqual(missingFolder.actors, []);
  assert.equal(missingFolder.folderMissing, true);
});

test("picker rows preserve nested folder depth and root actors", () => {
  const rows = buildActorPickerRows(actors.slice(0, 4), folders, { rootFolderId: "heroes" });
  assert.deepEqual(
    rows.map((row) => [row.type, row.id, row.depth]),
    [
      ["folder", "heroes", 0],
      ["actor", "wizard", 1],
      ["folder", "party", 1],
      ["actor", "fighter", 2],
      ["actor", "multiclass", 2],
      ["folder", "familiars", 2],
      ["actor", "familiar", 3]
    ]
  );
});
