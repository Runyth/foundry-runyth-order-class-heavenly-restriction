// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

const dashboard = fs.readFileSync(new URL("../templates/dashboard.hbs", import.meta.url), "utf8");
const gettingStarted = fs.readFileSync(new URL("../templates/getting-started.hbs", import.meta.url), "utf8");
const controller = fs.readFileSync(new URL("../scripts/apps/dashboard.mjs", import.meta.url), "utf8");

test("dashboard retains the simple selector and adds the optional hierarchical picker", () => {
  assert.match(dashboard, /#if hierarchicalActorPicker/);
  assert.match(dashboard, /name="actorSearch"/);
  assert.match(dashboard, /rohr-hierarchical-picker/);
  assert.match(dashboard, /name="actorPickerSearch"/);
  assert.doesNotMatch(dashboard, /#each actorPickerRows/);
  assert.match(dashboard, /data-actor-picker-tree/);
  assert.match(dashboard, /classSummary/);
  assert.doesNotMatch(dashboard, /Fighter level.*fighterLevel/);
});

test("getting started guidance is reachable and explains the ability choice", () => {
  assert.match(dashboard, /data-action="gettingStarted"/);
  assert.match(controller, /templates\/getting-started\.hbs/);
  assert.match(gettingStarted, /AbilityFormula/);
  assert.match(gettingStarted, /StrengthExplanation/);
  assert.match(gettingStarted, /DexterityExplanation/);
});


test("hierarchical actor rows are built lazily with delegated events and cooperative yielding", () => {
  assert.match(controller, /getDashboardContext\(\{ includeActorPickerRows: false \}\)/);
  assert.match(controller, /getDashboardActorPickerRows/);
  assert.match(controller, /forEachChunked/);
  assert.match(controller, /data-actor-picker-tree/);
  assert.doesNotMatch(controller, /querySelectorAll\(\"\[name='hierarchicalActorId'\]\"\)/);
});
