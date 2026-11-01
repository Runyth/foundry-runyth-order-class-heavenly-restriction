// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

const main = fs.readFileSync(new URL("../scripts/main.mjs", import.meta.url), "utf8");
const manifest = JSON.parse(fs.readFileSync(new URL("../module.json", import.meta.url), "utf8"));

test("Runyth Order provider descriptor satisfies API 1.0.0 validation", () => {
  assert.match(main, /moduleId:\s*MODULE_ID/);
  assert.match(main, /coreApi:\s*\{/);
  assert.match(main, /minimum:\s*CORE_API_VERSION/);
  assert.match(main, /capabilities:\s*\["content\.subclasses"\]/);
  assert.match(main, /naming:\s*PROVIDER_NAMING/);
  assert.deepEqual(manifest.flags.runyth, {
    orderName: "Runyth Order",
    moduleKind: "Class",
    contentName: "Heavenly Restriction",
    canonicalTitle: "Runyth Order: Class Heavenly Restriction",
    sourceCodeLicense: "AGPL-3.0-or-later"
  });
});

test("provider registration failures are isolated from the Foundry ready hook", () => {
  assert.match(main, /try\s*\{[\s\S]*api\.registerProvider/);
  assert.match(main, /catch \(error\)/);
});

test("reopening the dashboard reuses and focuses the rendered ApplicationV2 instance", () => {
  assert.match(main, /if \(dashboard\.rendered\)/);
  assert.match(main, /dashboard\.bringToFront\(\)/);
  assert.match(main, /dashboard \?\?= new HeavenlyRestrictionDashboard\(\)/);
});
