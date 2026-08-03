import { CORE_MODULE_ID, MODULE_ID, MODULE_TITLE, MODULE_VERSION, SETTING_KEYS } from "./constants.mjs";
import { CONTENT_PACKAGE } from "./content.mjs";
import { HeavenlyRestrictionDashboard } from "./apps/dashboard.mjs";
import { logger } from "./logger.mjs";
import {
  configureActorPickerSettingsUi,
  refreshActorFolderChoices,
  registerSettings
} from "./settings.mjs";
import {
  activateAbsoluteRestriction,
  createWorldExport,
  deleteWorldContent,
  handleLongRest,
  importExportEnvelope,
  importWorldContent,
  installOnActor,
  isBlockedArcaneUse,
  resetActorResources,
  shouldSynchroniseActorFromItem,
  syncActorFeatures,
  uninstallFromActor,
  useArcaneInterference,
  usePerfectParry
} from "./services/foundry-service.mjs";

const syncTimers = new Map();

function openDashboard() {
  if (!game.user?.isGM) {
    ui.notifications.warn(game.i18n.localize(`${MODULE_ID}.Errors.GameMasterRequired`));
    return null;
  }
  return new HeavenlyRestrictionDashboard().render({ force: true });
}

function registerCoreProvider() {
  const core = game.modules.get(CORE_MODULE_ID);
  const api = core?.api;
  if (!core?.active || typeof api?.registerProvider !== "function") {
    logger.warn("Runyth Order provider registration API was not available; standalone features remain operational.");
    return;
  }
  api.registerProvider({
    id: MODULE_ID,
    title: MODULE_TITLE,
    version: MODULE_VERSION,
    category: "class",
    content: "heavenly-restriction",
    openDashboard
  });
}

function exposeApi() {
  const module = game.modules.get(MODULE_ID);
  module.api = Object.freeze({
    version: MODULE_VERSION,
    content: CONTENT_PACKAGE,
    openDashboard,
    importWorldContent,
    deleteWorldContent,
    createWorldExport,
    importExportEnvelope,
    installOnActor,
    syncActorFeatures,
    uninstallFromActor,
    resetActorResources,
    useArcaneInterference,
    usePerfectParry,
    activateAbsoluteRestriction
  });
}

Hooks.once("init", () => {
  registerSettings(HeavenlyRestrictionDashboard);
});

Hooks.once("ready", () => {
  refreshActorFolderChoices();
  exposeApi();
  registerCoreProvider();
  Hooks.callAll(`${MODULE_ID}.ready`, game.modules.get(MODULE_ID).api);
});

Hooks.on("dnd5e.preUseActivity", (activity) => {
  if (!isBlockedArcaneUse(activity)) return true;
  if (game.settings.get(MODULE_ID, SETTING_KEYS.automationWarnings)) {
    ui.notifications.warn(game.i18n.localize(`${MODULE_ID}.Notifications.ArcaneVoidBlocked`));
  }
  return false;
});

Hooks.on("dnd5e.restCompleted", (actor, result) => {
  void handleLongRest(actor, result).catch((error) => logger.error(error));
});

Hooks.on("updateItem", (item) => {
  const actor = item.parent;
  if (!actor || !game.settings.get(MODULE_ID, SETTING_KEYS.autoSyncActorFeatures)) return;
  if (!actor.getFlag(MODULE_ID, "installed")) return;
  if (!shouldSynchroniseActorFromItem(item)) return;
  clearTimeout(syncTimers.get(actor.id));
  syncTimers.set(actor.id, setTimeout(() => {
    syncTimers.delete(actor.id);
    void syncActorFeatures(actor).catch((error) => logger.error(error));
  }, 250));
});

Hooks.on("renderSettingsConfig", (app, element) => {
  configureActorPickerSettingsUi(app, element);
});

for (const hook of ["createFolder", "updateFolder", "deleteFolder"]) {
  Hooks.on(hook, (folder) => {
    if (folder?.type === "Actor") refreshActorFolderChoices();
  });
}
