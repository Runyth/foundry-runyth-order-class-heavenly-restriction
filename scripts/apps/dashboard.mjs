import { MODULE_ID, MODULE_VERSION, SETTING_KEYS } from "../constants.mjs";
import {
  activateAbsoluteRestriction,
  createWorldExport,
  deleteWorldContent,
  downloadJson,
  getActorById,
  getDashboardContext,
  importExportEnvelope,
  importWorldContent,
  installOnActor,
  resetActorResources,
  syncActorFeatures,
  uninstallFromActor,
  useArcaneInterference,
  usePerfectParry
} from "../services/foundry-service.mjs";
import { logger } from "../logger.mjs";

async function confirmAction(contentKey) {
  if (!game.settings.get(MODULE_ID, SETTING_KEYS.confirmationRequired)) return true;
  return foundry.applications.api.DialogV2.confirm({
    window: { title: game.i18n.localize(`${MODULE_ID}.Confirm.Title`) },
    content: `<p>${game.i18n.localize(`${MODULE_ID}.${contentKey}`)}</p>`,
    rejectClose: false,
    modal: true
  });
}

function selectedActor(app) {
  const actorId = app.element.querySelector("[name='actorId']")?.value;
  const actor = getActorById(actorId);
  if (!actor) throw new Error(game.i18n.localize(`${MODULE_ID}.Errors.ActorNotFound`));
  return actor;
}

async function runAction(app, operation) {
  try {
    await operation();
    ui.notifications.info(game.i18n.localize(`${MODULE_ID}.Notifications.Success`));
    await app.render({ force: true });
  } catch (error) {
    logger.error(error);
    ui.notifications.error(error.message ?? String(error));
  }
}

async function importWorldAction() {
  await runAction(this, async () => importWorldContent());
}

async function deleteWorldAction() {
  if (!(await confirmAction("Confirm.DeleteWorld"))) return;
  await runAction(this, async () => deleteWorldContent());
}

async function exportWorldAction() {
  const envelope = createWorldExport();
  downloadJson(envelope, `${MODULE_ID}-v${MODULE_VERSION}-export.json`);
  ui.notifications.info(game.i18n.localize(`${MODULE_ID}.Notifications.Exported`));
}

async function importJsonAction() {
  const input = this.element.querySelector("[name='importFile']");
  const file = input?.files?.[0];
  if (!file) {
    ui.notifications.warn(game.i18n.localize(`${MODULE_ID}.Errors.ImportFile`));
    return;
  }
  await runAction(this, async () => {
    const envelope = JSON.parse(await file.text());
    await importExportEnvelope(envelope);
  });
}

async function installActorAction() {
  await runAction(this, async () => {
    const actor = selectedActor(this);
    const ability = this.element.querySelector("[name='interferenceAbility']")?.value ?? "str";
    await installOnActor(actor, ability);
  });
}

async function syncActorAction() {
  await runAction(this, async () => syncActorFeatures(selectedActor(this)));
}

async function uninstallActorAction() {
  if (!(await confirmAction("Confirm.UninstallActor"))) return;
  await runAction(this, async () => uninstallFromActor(selectedActor(this)));
}

async function resetActorAction() {
  await runAction(this, async () => resetActorResources(selectedActor(this)));
}

async function arcaneInterferenceAction() {
  await runAction(this, async () => useArcaneInterference(selectedActor(this)));
}

async function perfectParryAction() {
  await runAction(this, async () => usePerfectParry(selectedActor(this)));
}

async function absoluteRestrictionAction() {
  await runAction(this, async () => activateAbsoluteRestriction(selectedActor(this)));
}

async function resetWindowAction() {
  await game.settings.set(MODULE_ID, SETTING_KEYS.dashboardState, {});
  this.setPosition({
    width: 900,
    height: 720,
    left: Math.max(0, Math.round((window.innerWidth - 900) / 2)),
    top: Math.max(0, Math.round((window.innerHeight - 720) / 2))
  });
}

const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api;

export class HeavenlyRestrictionDashboard extends HandlebarsApplicationMixin(ApplicationV2) {
  static DEFAULT_OPTIONS = {
    id: `${MODULE_ID}-dashboard`,
    classes: [MODULE_ID, "standard-form"],
    tag: "section",
    window: {
      frame: true,
      positioned: true,
      resizable: true,
      minimizable: true,
      title: `${MODULE_ID}.Dashboard.Title`
    },
    position: { width: 900, height: 720 },
    actions: {
      importWorld: importWorldAction,
      deleteWorld: deleteWorldAction,
      exportWorld: exportWorldAction,
      importJson: importJsonAction,
      installActor: installActorAction,
      syncActor: syncActorAction,
      uninstallActor: uninstallActorAction,
      resetActor: resetActorAction,
      arcaneInterference: arcaneInterferenceAction,
      perfectParry: perfectParryAction,
      absoluteRestriction: absoluteRestrictionAction,
      resetWindow: resetWindowAction
    }
  };

  static PARTS = {
    main: { template: `modules/${MODULE_ID}/templates/dashboard.hbs` }
  };

  async _prepareContext() {
    return {
      ...(await super._prepareContext()),
      moduleId: MODULE_ID,
      version: MODULE_VERSION,
      ...getDashboardContext()
    };
  }

  async _onFirstRender(context, options) {
    await super._onFirstRender(context, options);
    const state = game.settings.get(MODULE_ID, SETTING_KEYS.dashboardState);
    if (state && Object.keys(state).length) this.setPosition(state);
  }

  async _onRender(context, options) {
    await super._onRender(context, options);
    const search = this.element.querySelector("[name='actorSearch']");
    const select = this.element.querySelector("[name='actorId']");
    search?.addEventListener("input", () => {
      const query = search.value.trim().toLocaleLowerCase(game.i18n.lang);
      for (const option of select.options) {
        option.hidden = query.length > 0 && !option.text.toLocaleLowerCase(game.i18n.lang).includes(query);
      }
    });
  }

  async close(options = {}) {
    const state = {
      width: this.position.width,
      height: this.position.height,
      left: this.position.left,
      top: this.position.top
    };
    await game.settings.set(MODULE_ID, SETTING_KEYS.dashboardState, state);
    return super.close(options);
  }
}
