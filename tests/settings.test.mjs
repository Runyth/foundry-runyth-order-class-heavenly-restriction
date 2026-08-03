import assert from "node:assert/strict";
import test from "node:test";

import { MODULE_ID, SETTING_KEYS } from "../scripts/constants.mjs";
import { registerSettings } from "../scripts/settings.mjs";

test("actor picker settings are opt-in and expose dependent filters", () => {
  const registered = new Map();
  globalThis.game = {
    folders: [
      { id: "party", name: "Party", type: "Actor", folder: null },
      { id: "familiars", name: "Familiars", type: "Actor", folder: "party" }
    ],
    i18n: { localize: (key) => key },
    settings: {
      registerMenu() {},
      register(namespace, key, data) {
        registered.set(`${namespace}.${key}`, data);
      }
    }
  };

  registerSettings(class Dashboard {});

  assert.equal(registered.get(`${MODULE_ID}.${SETTING_KEYS.hierarchicalActorPicker}`).default, false);
  assert.equal(registered.get(`${MODULE_ID}.${SETTING_KEYS.actorNameRegex}`).default, "");
  assert.equal(registered.get(`${MODULE_ID}.${SETTING_KEYS.actorFolderId}`).default, "");
  assert.equal(registered.get(`${MODULE_ID}.${SETTING_KEYS.actorFolderRecursive}`).default, true);
  assert.deepEqual(
    Object.keys(registered.get(`${MODULE_ID}.${SETTING_KEYS.actorFolderId}`).choices),
    ["", "party", "familiars"]
  );
});
