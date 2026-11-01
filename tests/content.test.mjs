// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import assert from "node:assert/strict";
import test from "node:test";

import {
  CONTENT_PACKAGE,
  createWorldItemSources,
  validateContentPackage
} from "../scripts/content.mjs";

test("content package preserves the canonical subclass structure", () => {
  const result = validateContentPackage(CONTENT_PACKAGE);
  assert.deepEqual(result.errors, []);
  assert.equal(CONTENT_PACKAGE.subclass.name, "Heavenly Restriction");
  assert.deepEqual(
    CONTENT_PACKAGE.subclass.features.map((feature) => feature.level),
    [3, 3, 3, 7, 10, 15, 18]
  );
});

test("world sources resolve subclass advancement grants", () => {
  const sources = createWorldItemSources(CONTENT_PACKAGE, {
    "arcane-void": "Item.arcaneVoid000001",
    "superhuman-physique": "Item.superhuman00001",
    "arcane-interference": "Item.arcaneInterfere1",
    "arcane-rejection": "Item.arcaneReject001",
    "perfect-parry": "Item.perfectParry0001",
    "heavenly-awareness": "Item.heavenAware001",
    "absolute-restriction": "Item.absoluteRestr01"
  });

  assert.equal(sources.length, 8);
  const subclass = sources.at(-1);
  assert.equal(subclass.type, "subclass");
  assert.equal(subclass.system.classIdentifier, "fighter");
  assert.equal(subclass.system.advancement.length, 5);
  assert.ok(subclass.system.advancement.every((entry) => entry._id.length === 16));
});
