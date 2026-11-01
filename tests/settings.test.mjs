// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import assert from "node:assert/strict";
import test from "node:test";

import { MODULE_ID, SETTING_KEYS } from "../scripts/constants.mjs";
import { configureActorPickerSettingsUi, registerSettings } from "../scripts/settings.mjs";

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

test("dependent actor picker settings are disabled until the opt-in checkbox is enabled", () => {
  const listeners = new Map();
  const toggle = {
    checked: false,
    addEventListener(name, listener) {
      listeners.set(name, listener);
    }
  };
  const groups = [];
  const inputs = new Map();
  for (const key of [
    SETTING_KEYS.actorNameRegex,
    SETTING_KEYS.actorFolderId,
    SETTING_KEYS.actorFolderRecursive
  ]) {
    const group = {
      disabledClass: false,
      ariaDisabled: null,
      classList: {
        toggle(name, value) {
          assert.equal(name, "rohr-setting-disabled");
          group.disabledClass = value;
        }
      },
      setAttribute(name, value) {
        assert.equal(name, "aria-disabled");
        group.ariaDisabled = value;
      }
    };
    groups.push(group);
    inputs.set(key, {
      disabled: false,
      closest() {
        return group;
      }
    });
  }
  const root = {
    querySelector(selector) {
      if (selector.includes(SETTING_KEYS.hierarchicalActorPicker)) return toggle;
      for (const [key, input] of inputs) if (selector.includes(key)) return input;
      return null;
    }
  };

  configureActorPickerSettingsUi({}, root);
  assert.equal([...inputs.values()].every((input) => input.disabled), true);
  assert.equal(groups.every((group) => group.disabledClass && group.ariaDisabled === "true"), true);

  toggle.checked = true;
  listeners.get("change")();
  assert.equal([...inputs.values()].every((input) => !input.disabled), true);
  assert.equal(groups.every((group) => !group.disabledClass && group.ariaDisabled === "false"), true);
});
