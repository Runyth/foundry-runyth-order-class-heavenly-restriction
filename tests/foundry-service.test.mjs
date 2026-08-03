import assert from "node:assert/strict";
import test from "node:test";

import {
  getActorProficiency,
  getFighterLevel,
  isBlockedArcaneUse
} from "../scripts/services/foundry-service.mjs";

function actorWithItems(items, installed = true) {
  return {
    items,
    system: { attributes: { prof: 4 } },
    getFlag(namespace, key) {
      return namespace === "runyth-order-class-heavenly-restriction" && key === "installed"
        ? installed
        : undefined;
    }
  };
}

test("Fighter level and prepared proficiency are read without name-only coupling", () => {
  const actor = actorWithItems([
    { type: "class", name: "Fighter", system: { identifier: "fighter", levels: 11 } }
  ]);
  assert.equal(getFighterLevel(actor), 11);
  assert.equal(getActorProficiency(actor), 4);
});

test("Arcane Void blocks spells, scrolls, and explicit Spellcaster prerequisites", () => {
  const actor = actorWithItems([]);
  const spell = { item: { type: "spell", actor, system: {} } };
  const scroll = { item: { type: "consumable", actor, system: { type: { value: "scroll" } } } };
  const gated = { item: { type: "feat", actor, system: { requirements: "Requires a Spellcaster" } } };
  const mundane = { item: { type: "weapon", actor, system: {} } };
  assert.equal(isBlockedArcaneUse(spell), true);
  assert.equal(isBlockedArcaneUse(scroll), true);
  assert.equal(isBlockedArcaneUse(gated), true);
  assert.equal(isBlockedArcaneUse(mundane), false);
});

test("Arcane Void does not affect actors without the subclass", () => {
  const actor = actorWithItems([], false);
  assert.equal(isBlockedArcaneUse({ item: { type: "spell", actor, system: {} } }), false);
});
