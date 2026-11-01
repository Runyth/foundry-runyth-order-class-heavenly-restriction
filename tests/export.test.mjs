// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import assert from "node:assert/strict";
import test from "node:test";

import { CONTENT_PACKAGE } from "../scripts/content.mjs";
import { createExportEnvelope, validateExportEnvelope } from "../scripts/export.mjs";

test("export envelopes are deterministic and validated", () => {
  const envelope = createExportEnvelope(CONTENT_PACKAGE, {
    exportedAt: "2026-08-03T17:18:00.000Z",
    foundryVersion: "13.347",
    systemVersion: "5.3.3"
  });

  assert.equal(envelope.schemaVersion, 1);
  assert.equal(envelope.module.id, "runyth-order-class-heavenly-restriction");
  assert.deepEqual(validateExportEnvelope(envelope).errors, []);
});
