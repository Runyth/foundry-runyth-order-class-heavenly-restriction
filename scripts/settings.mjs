import {
  CONTENT_FOLDER_DEFAULT,
  MODULE_ID,
  SETTING_KEYS
} from "./constants.mjs";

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
