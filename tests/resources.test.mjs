// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import assert from "node:assert/strict";
import test from "node:test";

import {
  calculateProficiencyBonus,
  computeArcaneInterferenceDc,
  createResourceState,
  getUnlockedFeatureIds,
  synchroniseResourceState
} from "../scripts/rules.mjs";

test("proficiency bonus follows the 2024 level progression", () => {
  assert.equal(calculateProficiencyBonus(1), 2);
  assert.equal(calculateProficiencyBonus(5), 3);
  assert.equal(calculateProficiencyBonus(9), 4);
  assert.equal(calculateProficiencyBonus(13), 5);
  assert.equal(calculateProficiencyBonus(17), 6);
});

test("Arcane Interference DC uses proficiency and the chosen modifier", () => {
  assert.equal(computeArcaneInterferenceDc(4, 5), 17);
});

test("resource state and feature unlocking are level-aware", () => {
  assert.deepEqual(createResourceState(4, 2), {
    arcaneInterference: { value: 0, max: 0 },
    perfectParry: { value: 0, max: 0 },
    absoluteRestriction: { value: 0, max: 0 }
  });
  assert.deepEqual(createResourceState(4, 3), {
    arcaneInterference: { value: 4, max: 4 },
    perfectParry: { value: 0, max: 0 },
    absoluteRestriction: { value: 0, max: 0 }
  });
  assert.deepEqual(createResourceState(6, 18), {
    arcaneInterference: { value: 6, max: 6 },
    perfectParry: { value: 6, max: 6 },
    absoluteRestriction: { value: 1, max: 1 }
  });

  assert.deepEqual(
    synchroniseResourceState({
      arcaneInterference: { value: 2, max: 3 },
      perfectParry: { value: 0, max: 0 },
      absoluteRestriction: { value: 0, max: 0 }
    }, 4, 10),
    {
      arcaneInterference: { value: 3, max: 4 },
      perfectParry: { value: 4, max: 4 },
      absoluteRestriction: { value: 0, max: 0 }
    }
  );
  assert.deepEqual(getUnlockedFeatureIds(10), [
    "arcane-void",
    "superhuman-physique",
    "arcane-interference",
    "arcane-rejection",
    "perfect-parry"
  ]);
});
