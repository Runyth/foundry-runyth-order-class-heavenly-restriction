// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import assert from "node:assert/strict";
import test from "node:test";

import {
  activateAbsoluteRestriction,
  importWorldContent,
  installOnActor,
  syncActorFeatures,
  uninstallFromActor,
  usePerfectParry
} from "../scripts/services/foundry-service.mjs";

const MODULE_ID = "runyth-order-class-heavenly-restriction";

function getPath(object, path) {
  return path.split(".").reduce((value, key) => value?.[key], object);
}

function setPath(object, path, value) {
  const parts = path.split(".");
  let cursor = object;
  for (const part of parts.slice(0, -1)) cursor = cursor[part] ??= {};
  cursor[parts.at(-1)] = value;
}

function mockDocument(source, id) {
  const document = {
    ...structuredClone(source),
    id,
    uuid: `Item.${id}`,
    getFlag(namespace, key) {
      return getPath(this.flags?.[namespace] ?? {}, key);
    },
    async update(changes) {
      Object.assign(this, structuredClone(changes));
      return this;
    }
  };
  return document;
}

function configureFoundryWorld() {
  const settings = new Map([
    [`${MODULE_ID}.contentFolderName`, "Runyth Order: Heavenly Restriction"],
    [`${MODULE_ID}.operationLog`, []]
  ]);
  globalThis.game = {
    testMetrics: { itemCreateCalls: 0, itemCreateBatchCalls: 0, itemUpdateBatchCalls: 0 },
    version: "13.347",
    system: { id: "dnd5e", version: "5.3.3" },
    user: { id: "gm", name: "GM", isGM: true },
    items: [],
    folders: [],
    actors: [],
    settings: {
      get(namespace, key) {
        return settings.get(`${namespace}.${key}`);
      },
      async set(namespace, key, value) {
        settings.set(`${namespace}.${key}`, structuredClone(value));
        return value;
      }
    },
    i18n: {
      lang: "en",
      format(key, data) {
        return `${key}:${JSON.stringify(data)}`;
      }
    }
  };
  let sequence = 0;
  globalThis.foundry = {
    documents: {
      Folder: {
        async create(source) {
          const folder = { ...source, id: `folder${++sequence}`, folder: null };
          game.folders.push(folder);
          return folder;
        }
      },
      Item: {
        async create(source) {
          game.testMetrics.itemCreateCalls += 1;
          const document = mockDocument(source, `item${++sequence}`);
          game.items.push(document);
          return document;
        },
        async createDocuments(sources) {
          game.testMetrics.itemCreateBatchCalls += 1;
          return Promise.all(sources.map((source) => this.create(source)));
        },
        async updateDocuments(updates) {
          game.testMetrics.itemUpdateBatchCalls += 1;
          return Promise.all(updates.map(async (update) => {
            const existing = game.items.find((item) => item.id === update._id);
            const source = structuredClone(update);
            delete source._id;
            return existing.update(source);
          }));
        },
        async deleteDocuments(ids) {
          game.items = game.items.filter((item) => !ids.includes(item.id));
        }
      }
    }
  };
  return settings;
}

function createActor(level = 10) {
  const flags = {};
  let sequence = 0;
  const actor = {
    id: "actor1",
    name: "Restricted Fighter",
    type: "character",
    isOwner: true,
    system: {
      attributes: { prof: 4 },
      abilities: { str: { mod: 5 }, dex: { mod: 3 } }
    },
    items: [
      mockDocument({
        name: "Fighter",
        type: "class",
        system: { identifier: "fighter", levels: level },
        flags: {}
      }, "fighterClass")
    ],
    effects: [],
    getFlag(namespace, key) {
      return getPath(flags[namespace] ?? {}, key);
    },
    async setFlag(namespace, key, value) {
      flags[namespace] ??= {};
      setPath(flags[namespace], key, structuredClone(value));
      return value;
    },
    async update(changes) {
      for (const [path, value] of Object.entries(changes)) {
        const deleteMatch = path.match(/^flags\.-=(.+)$/);
        if (deleteMatch) delete flags[deleteMatch[1]];
        else if (path.startsWith("flags.")) setPath(flags, path.slice(6), structuredClone(value));
      }
      return this;
    },
    async createEmbeddedDocuments(type, sources) {
      assert.equal(type, "Item");
      const created = sources.map((source) => {
        const document = mockDocument(source, `embedded${++sequence}`);
        document.parent = actor;
        actor.items.push(document);
        return document;
      });
      return created;
    },
    async deleteEmbeddedDocuments(type, ids) {
      if (type === "Item") actor.items = actor.items.filter((item) => !ids.includes(item.id));
      if (type === "ActiveEffect") actor.effects = actor.effects.filter((effect) => !ids.includes(effect.id));
      return ids;
    }
  };
  return actor;
}

test("world import is idempotent and records operations", async () => {
  const settings = configureFoundryWorld();
  const first = await importWorldContent();
  assert.deepEqual({ created: first.created, updated: first.updated }, { created: 8, updated: 0 });
  assert.equal(game.items.length, 8);
  assert.equal(game.folders.length, 1);
  assert.equal(game.testMetrics.itemCreateBatchCalls, 2);
  assert.equal(game.testMetrics.itemCreateCalls, 8);

  const second = await importWorldContent();
  assert.deepEqual({ created: second.created, updated: second.updated }, { created: 0, updated: 8 });
  assert.equal(game.items.length, 8);
  assert.equal(game.folders.length, 1);
  assert.equal(game.testMetrics.itemUpdateBatchCalls, 2);
  assert.equal(settings.get(`${MODULE_ID}.operationLog`).length, 2);
});

test("actor installation, level synchronisation, and uninstall are repeatable", async () => {
  configureFoundryWorld();
  const actor = createActor(10);
  game.actors.push(actor);

  const installed = await installOnActor(actor, "dex");
  assert.equal(installed.created, 6);
  assert.equal(actor.getFlag(MODULE_ID, "installed"), true);
  assert.equal(actor.getFlag(MODULE_ID, "interferenceAbility"), "dex");
  assert.equal(actor.items.filter((item) => item.flags?.[MODULE_ID]).length, 6);

  const repeated = await installOnActor(actor, "dex");
  assert.equal(repeated.created, 0);
  assert.equal(actor.items.filter((item) => item.flags?.[MODULE_ID]).length, 6);

  actor.items.find((item) => item.type === "class").system.levels = 15;
  const synced = await syncActorFeatures(actor);
  assert.deepEqual(synced, { created: 1, deleted: 0 });
  assert.equal(actor.items.filter((item) => item.flags?.[MODULE_ID]).length, 7);

  const removed = await uninstallFromActor(actor);
  assert.equal(removed.deletedItems, 7);
  assert.equal(actor.getFlag(MODULE_ID, "installed"), undefined);
  assert.equal(actor.items.filter((item) => item.flags?.[MODULE_ID]).length, 0);
});


test("feature controls enforce subclass level gates before consuming resources", async () => {
  configureFoundryWorld();
  const actor = createActor(3);
  game.actors.push(actor);
  await installOnActor(actor, "str");

  await assert.rejects(() => usePerfectParry(actor), /FeatureLevel.*10/i);
  await assert.rejects(() => activateAbsoluteRestriction(actor), /FeatureLevel.*18/i);
  assert.deepEqual(actor.getFlag(MODULE_ID, "resources"), {
    arcaneInterference: { value: 4, max: 4 },
    perfectParry: { value: 0, max: 0 },
    absoluteRestriction: { value: 0, max: 0 }
  });
});


test("world mutations require a Game Master", async () => {
  configureFoundryWorld();
  game.user.isGM = false;

  await assert.rejects(() => importWorldContent(), /GameMasterRequired/);
  assert.equal(game.items.length, 0);
  assert.equal(game.folders.length, 0);
});

test("feature controls require actor control and an installed feature item", async () => {
  configureFoundryWorld();
  const actor = createActor(10);
  game.actors.push(actor);
  await installOnActor(actor, "str");

  actor.isOwner = false;
  game.user.isGM = false;
  await assert.rejects(() => usePerfectParry(actor), /ActorPermission/);

  actor.isOwner = true;
  actor.items = actor.items.filter((item) => item.flags?.[MODULE_ID]?.contentId !== "perfect-parry");
  await assert.rejects(() => usePerfectParry(actor), /FeatureMissing/);
});


test("world import recognises canonical provenance when local content flags are absent", async () => {
  configureFoundryWorld();
  await importWorldContent();
  const migrated = game.items.find((item) => item.flags?.[MODULE_ID]?.contentId === "arcane-void");
  delete migrated.flags[MODULE_ID];

  const result = await importWorldContent();
  assert.deepEqual({ created: result.created, updated: result.updated }, { created: 0, updated: 8 });
  assert.equal(game.items.length, 8);
});

test("actor synchronisation restores a missing managed subclass Item", async () => {
  configureFoundryWorld();
  const actor = createActor(10);
  game.actors.push(actor);
  await installOnActor(actor, "str");
  actor.items = actor.items.filter((item) => item.flags?.[MODULE_ID]?.contentId !== "heavenly-restriction");

  const result = await syncActorFeatures(actor);
  assert.deepEqual(result, { created: 1, deleted: 0 });
  assert.equal(
    actor.items.some((item) => item.flags?.[MODULE_ID]?.contentId === "heavenly-restriction"),
    true
  );
});

test("failed feature execution restores the consumed resource", async () => {
  configureFoundryWorld();
  const actor = createActor(10);
  actor.getRollData = () => actor.system;
  game.actors.push(actor);
  await installOnActor(actor, "str");
  globalThis.foundry.dice = {
    Roll: class {
      async evaluate() {
        throw new Error("Synthetic roll failure");
      }
    }
  };

  await assert.rejects(() => usePerfectParry(actor), /Synthetic roll failure/);
  assert.equal(actor.getFlag(MODULE_ID, "resources").perfectParry.value, 4);
});
