// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import assert from "node:assert/strict";
import test from "node:test";

import {
  getActorProficiency,
  getDashboardContext,
  getFighterLevel,
  invalidateDashboardContext,
  isBlockedArcaneUse,
  shouldSynchroniseActorFromItem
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
  const attunementGated = {
    item: {
      type: "equipment",
      actor,
      system: { attunement: { requirements: "Requires attunement by a Spellcaster" } }
    }
  };
  const mundane = { item: { type: "weapon", actor, system: {} } };
  assert.equal(isBlockedArcaneUse(spell), true);
  assert.equal(isBlockedArcaneUse(scroll), true);
  assert.equal(isBlockedArcaneUse(gated), true);
  assert.equal(isBlockedArcaneUse(attunementGated), true);
  assert.equal(isBlockedArcaneUse(mundane), false);
});

test("Arcane Void does not affect actors without the subclass", () => {
  const actor = actorWithItems([], false);
  assert.equal(isBlockedArcaneUse({ item: { type: "spell", actor, system: {} } }), false);
});


test("actor auto-synchronisation reacts only to the Fighter class or managed subclass", () => {
  assert.equal(shouldSynchroniseActorFromItem({
    type: "class",
    system: { identifier: "fighter" },
    flags: {}
  }), true);
  assert.equal(shouldSynchroniseActorFromItem({
    type: "class",
    system: { identifier: "wizard" },
    flags: {}
  }), false);
  assert.equal(shouldSynchroniseActorFromItem({
    type: "subclass",
    system: { identifier: "heavenly-restriction" },
    flags: {
      "runyth-order": {
        source: {
          moduleId: "runyth-order-class-heavenly-restriction",
          contentId: "heavenly-restriction"
        }
      }
    }
  }), true);
  assert.equal(shouldSynchroniseActorFromItem({
    type: "subclass",
    system: { identifier: "champion" },
    flags: {}
  }), false);
});

test("dashboard context reports actual class profiles and honours hierarchical filters", () => {
  const folder = { id: "party", name: "Party", type: "Actor", folder: null };
  const settings = new Map([
    ["hierarchicalActorPicker", true],
    ["actorFolderId", "party"],
    ["actorFolderRecursive", false],
    ["actorNameRegex", "Fighter"],
    ["operationLog", []]
  ]);
  const makeActor = ({ id, name, identifier, level, actorFolder = folder }) => ({
    id,
    name,
    type: "character",
    isOwner: true,
    folder: actorFolder,
    items: [{ type: "class", name: identifier, identifier: identifier.toLowerCase(), system: { levels: level } }],
    system: { details: { level } },
    getFlag() {
      return undefined;
    }
  });
  globalThis.game = {
    version: "13.350",
    system: { version: "5.3.3" },
    user: { isGM: true },
    actors: [
      makeActor({ id: "fighter", name: "Fighter Hero", identifier: "Fighter", level: 8 }),
      makeActor({ id: "wizard", name: "Wizard Hero", identifier: "Wizard", level: 8 })
    ],
    folders: [folder],
    items: [],
    modules: new Map([["runyth-order", { active: true }]]),
    settings: {
      get(namespace, key) {
        return settings.get(key);
      }
    },
    i18n: {
      lang: "en",
      format(key, data = {}) {
        return `${key}:${JSON.stringify(data)}`;
      }
    }
  };

  const context = getDashboardContext();
  assert.equal(context.hierarchicalActorPicker, true);
  assert.deepEqual(context.actors.map((actor) => actor.id), ["fighter"]);
  assert.equal(context.actors[0].fighterLevel, 8);
  assert.equal(context.actors[0].classSummary, "Fighter 8");
  assert.equal(context.actorPickerRows.some((row) => row.isFolder && row.id === "party"), true);
});


test("dashboard context caches class profiles until an explicit world invalidation", () => {
  let identifierReads = 0;
  const classItem = {
    type: "class",
    name: "Fighter",
    get identifier() {
      identifierReads += 1;
      return "fighter";
    },
    system: { levels: 6 }
  };
  globalThis.game = {
    version: "13.351",
    system: { version: "5.3.3" },
    user: { isGM: true },
    actors: [{
      id: "cached",
      name: "Cached Fighter",
      type: "character",
      isOwner: true,
      folder: null,
      items: [classItem],
      system: { details: { level: 6 } },
      getFlag() {
        return undefined;
      }
    }],
    folders: [],
    items: [],
    modules: new Map([["runyth-order", { active: true }]]),
    settings: {
      get(namespace, key) {
        return {
          hierarchicalActorPicker: false,
          actorFolderRecursive: true,
          operationLog: []
        }[key];
      }
    },
    i18n: {
      lang: "en",
      format(key) {
        return key;
      }
    }
  };

  invalidateDashboardContext();
  getDashboardContext({ includeActorPickerRows: false });
  getDashboardContext({ includeActorPickerRows: false });
  assert.equal(identifierReads, 1);

  invalidateDashboardContext();
  getDashboardContext({ includeActorPickerRows: false });
  assert.equal(identifierReads, 2);
});
