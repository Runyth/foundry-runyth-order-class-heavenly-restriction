// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import assert from "node:assert/strict";
import test from "node:test";

import { CONTENT_PACKAGE } from "../scripts/content.mjs";

test("source-specific restrictions and formulas are preserved", () => {
  const byId = Object.fromEntries(CONTENT_PACKAGE.subclass.features.map((feature) => [feature.id, feature]));
  assert.match(byId["arcane-void"].description, /cannot cast spells by any means/);
  assert.match(byId["arcane-void"].description, /cannot use Spell Scrolls/);
  assert.match(byId["arcane-interference"].description, /8 \+ your Proficiency Bonus \+ your Strength or Dexterity modifier/);
  assert.match(byId["perfect-parry"].description, /1d10 \+ your Proficiency Bonus \+ your Strength modifier/);
  assert.match(byId["absolute-restriction"].description, /one additional Reaction every round/);
});
