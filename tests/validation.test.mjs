// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import assert from "node:assert/strict";
import test from "node:test";

import { CONTENT_PACKAGE, validateContentPackage } from "../scripts/content.mjs";
import { createExportEnvelope, validateExportEnvelope } from "../scripts/export.mjs";
import { consumeResource } from "../scripts/rules.mjs";

test("content validation rejects incompatible and duplicate records", () => {
  const invalid = structuredClone(CONTENT_PACKAGE);
  invalid.schemaVersion = 99;
  invalid.subclass.features[1].id = invalid.subclass.features[0].id;
  const result = validateContentPackage(invalid);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes("schemaVersion")));
  assert.ok(result.errors.some((error) => error.includes("Duplicate")));
});

test("export validation rejects another module", () => {
  const envelope = createExportEnvelope(CONTENT_PACKAGE);
  envelope.module.id = "another-module";
  const result = validateExportEnvelope(envelope);
  assert.equal(result.valid, false);
  assert.ok(result.errors.includes("Export belongs to another module."));
});

test("resource consumption is immutable and stops at zero", () => {
  const state = {
    arcaneInterference: { value: 1, max: 3 },
    perfectParry: { value: 0, max: 3 },
    absoluteRestriction: { value: 1, max: 1 }
  };
  const first = consumeResource(state, "arcaneInterference");
  assert.equal(first.consumed, true);
  assert.equal(first.state.arcaneInterference.value, 0);
  assert.equal(state.arcaneInterference.value, 1);
  const second = consumeResource(first.state, "arcaneInterference");
  assert.equal(second.consumed, false);
  assert.throws(() => consumeResource(state, "missing"), /Unknown resource/);
});
