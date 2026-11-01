// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import {
  CONTENT_FOLDER_DEFAULT,
  MODULE_ID,
  SETTING_KEYS
} from "./constants.mjs";
import { createActorFolderChoices } from "./actor-selection.mjs";
import { invalidateDashboardContext } from "./services/foundry-service.mjs";
import { scheduleIdleTask } from "./performance.mjs";

let cancelFolderChoiceRefresh = null;
let folderChoiceRefreshTimer = null;

function actorFolderChoices() {
  const label = game.i18n?.localize?.(`${MODULE_ID}.Settings.ActorFolder.All`) ?? "All Actor Folders";
  return createActorFolderChoices(game.folders ?? [], label);
}

export function refreshActorFolderChoices() {
  const setting = game.settings.settings?.get(`${MODULE_ID}.${SETTING_KEYS.actorFolderId}`);
  if (setting) setting.choices = actorFolderChoices();
}

export function scheduleActorFolderChoicesRefresh() {
  if (folderChoiceRefreshTimer !== null) globalThis.clearTimeout(folderChoiceRefreshTimer);
  cancelFolderChoiceRefresh?.();
  folderChoiceRefreshTimer = globalThis.setTimeout(() => {
    folderChoiceRefreshTimer = null;
    cancelFolderChoiceRefresh = scheduleIdleTask(() => {
      cancelFolderChoiceRefresh = null;
      refreshActorFolderChoices();
    }, { timeout: 250 });
  }, 50);
}

function invalidateDashboard() {
  invalidateDashboardContext();
}

function registerActorPickerSettings() {
  game.settings.register(MODULE_ID, SETTING_KEYS.hierarchicalActorPicker, {
    name: `${MODULE_ID}.Settings.HierarchicalActorPicker.Name`,
    hint: `${MODULE_ID}.Settings.HierarchicalActorPicker.Hint`,
    scope: "world",
    config: true,
    type: Boolean,
    default: false,
    onChange: invalidateDashboard
  });

  game.settings.register(MODULE_ID, SETTING_KEYS.actorNameRegex, {
    name: `${MODULE_ID}.Settings.ActorNameRegex.Name`,
    hint: `${MODULE_ID}.Settings.ActorNameRegex.Hint`,
    scope: "world",
    config: true,
    type: String,
    default: "",
    onChange: invalidateDashboard
  });

  game.settings.register(MODULE_ID, SETTING_KEYS.actorFolderId, {
    name: `${MODULE_ID}.Settings.ActorFolder.Name`,
    hint: `${MODULE_ID}.Settings.ActorFolder.Hint`,
    scope: "world",
    config: true,
    type: String,
    choices: actorFolderChoices(),
    default: "",
    onChange: invalidateDashboard
  });

  game.settings.register(MODULE_ID, SETTING_KEYS.actorFolderRecursive, {
    name: `${MODULE_ID}.Settings.ActorFolderRecursive.Name`,
    hint: `${MODULE_ID}.Settings.ActorFolderRecursive.Hint`,
    scope: "world",
    config: true,
    type: Boolean,
    default: true,
    onChange: invalidateDashboard
  });
}

export function configureActorPickerSettingsUi(app, renderedElement) {
  const root = renderedElement?.querySelector
    ? renderedElement
    : renderedElement?.[0]?.querySelector
      ? renderedElement[0]
      : app?.element;
  if (!root?.querySelector) return;

  const toggle = root.querySelector(`[name="${MODULE_ID}.${SETTING_KEYS.hierarchicalActorPicker}"]`);
  if (!toggle) return;
  const dependentKeys = [
    SETTING_KEYS.actorNameRegex,
    SETTING_KEYS.actorFolderId,
    SETTING_KEYS.actorFolderRecursive
  ];
  const update = () => {
    const enabled = toggle.checked === true;
    for (const key of dependentKeys) {
      const input = root.querySelector(`[name="${MODULE_ID}.${key}"]`);
      if (!input) continue;
      input.disabled = !enabled;
      const group = input.closest?.(".form-group");
      group?.classList.toggle("rohr-setting-disabled", !enabled);
      group?.setAttribute("aria-disabled", String(!enabled));
    }
  };
  toggle.addEventListener("change", update);
  update();
}

export function registerSettings(DashboardClass) {
  game.settings.registerMenu(MODULE_ID, "dashboard", {
    name: `${MODULE_ID}.Settings.Dashboard.Name`,
    label: `${MODULE_ID}.Settings.Dashboard.Label`,
    hint: `${MODULE_ID}.Settings.Dashboard.Hint`,
    icon: "fa-solid fa-person-rays",
    type: DashboardClass,
    restricted: true
  });

  game.settings.register(MODULE_ID, SETTING_KEYS.contentFolderName, {
    name: `${MODULE_ID}.Settings.ContentFolder.Name`,
    hint: `${MODULE_ID}.Settings.ContentFolder.Hint`,
    scope: "world",
    config: true,
    type: String,
    default: CONTENT_FOLDER_DEFAULT
  });

  game.settings.register(MODULE_ID, SETTING_KEYS.confirmationRequired, {
    name: `${MODULE_ID}.Settings.Confirmation.Name`,
    hint: `${MODULE_ID}.Settings.Confirmation.Hint`,
    scope: "world",
    config: true,
    type: Boolean,
    default: true
  });

  game.settings.register(MODULE_ID, SETTING_KEYS.automationWarnings, {
    name: `${MODULE_ID}.Settings.AutomationWarnings.Name`,
    hint: `${MODULE_ID}.Settings.AutomationWarnings.Hint`,
    scope: "world",
    config: true,
    type: Boolean,
    default: true
  });

  game.settings.register(MODULE_ID, SETTING_KEYS.autoSyncActorFeatures, {
    name: `${MODULE_ID}.Settings.AutoSync.Name`,
    hint: `${MODULE_ID}.Settings.AutoSync.Hint`,
    scope: "world",
    config: true,
    type: Boolean,
    default: true
  });

  registerActorPickerSettings();

  game.settings.register(MODULE_ID, SETTING_KEYS.debugLogging, {
    name: `${MODULE_ID}.Settings.Debug.Name`,
    hint: `${MODULE_ID}.Settings.Debug.Hint`,
    scope: "client",
    config: true,
    type: Boolean,
    default: false
  });

  game.settings.register(MODULE_ID, SETTING_KEYS.dashboardState, {
    scope: "client",
    config: false,
    type: Object,
    default: {}
  });

  game.settings.register(MODULE_ID, SETTING_KEYS.operationLog, {
    scope: "world",
    config: false,
    type: Array,
    default: []
  });
}
