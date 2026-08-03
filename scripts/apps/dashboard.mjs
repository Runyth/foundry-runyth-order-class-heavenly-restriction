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


function clampDashboardPosition(state = {}) {
  const viewportWidth = Math.max(320, window.innerWidth);
  const viewportHeight = Math.max(320, window.innerHeight);
  const width = Math.min(viewportWidth, Math.max(Math.min(544, viewportWidth), Number(state.width) || 900));
  const height = Math.min(viewportHeight, Math.max(Math.min(480, viewportHeight), Number(state.height) || 720));
  return {
    width,
    height,
    left: Math.min(Math.max(0, Number(state.left) || 0), Math.max(0, viewportWidth - width)),
    top: Math.min(Math.max(0, Number(state.top) || 0), Math.max(0, viewportHeight - height))
  };
}

function updateActorControls(app) {
  const actorSelect = app.element.querySelector("[name='actorId']");
  const selected = actorSelect?.selectedOptions?.[0];
  const hasActor = Boolean(selected?.value);
  const level = Number(selected?.dataset.level ?? 0);
  const installed = selected?.dataset.installed === "true";
  const ability = app.element.querySelector("[name='interferenceAbility']");
  if (hasActor && ability && ["str", "dex"].includes(selected.dataset.ability)) {
    ability.value = selected.dataset.ability;
  }
  for (const button of app.element.querySelectorAll("button[data-min-level], button[data-requires-installed]")) {
    const minimumLevel = Number(button.dataset.minLevel ?? 0);
    const requiresInstalled = button.hasAttribute("data-requires-installed");
    button.disabled = !hasActor || level < minimumLevel || (requiresInstalled && !installed);
  }
}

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
  app.selectedActorId = actorId ?? "";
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
  this.setPosition(clampDashboardPosition({
    width: 900,
    height: 720,
    left: Math.round((window.innerWidth - 900) / 2),
    top: Math.round((window.innerHeight - 720) / 2)
  }));
}

async function gettingStartedAction() {
  const content = await foundry.applications.handlebars.renderTemplate(
    `modules/${MODULE_ID}/templates/getting-started.hbs`,
    {}
  );
  new foundry.applications.api.DialogV2({
    window: { title: game.i18n.localize(`${MODULE_ID}.GettingStarted.Title`) },
    content,
    buttons: [{
      action: "close",
      label: game.i18n.localize(`${MODULE_ID}.GettingStarted.Close`),
      icon: "fa-solid fa-check",
      default: true
    }]
  }).render({ force: true });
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
      resetWindow: resetWindowAction,
      gettingStarted: gettingStartedAction
    }
  };

  static PARTS = {
    main: { template: `modules/${MODULE_ID}/templates/dashboard.hbs` }
  };

  async _prepareContext() {
    const dashboard = getDashboardContext();
    const selectedActor = dashboard.actors.find((actor) => actor.id === this.selectedActorId);
    const selectedActorId = selectedActor?.id ?? "";
    return {
      ...(await super._prepareContext()),
      moduleId: MODULE_ID,
      version: MODULE_VERSION,
      ...dashboard,
      selectedActorId,
      selectedActorLabel: selectedActor ? `${selectedActor.name} · ${selectedActor.classSummary}` : "",
      actors: dashboard.actors.map((actor) => ({
        ...actor,
        selected: actor.id === selectedActorId
      })),
      actorPickerRows: dashboard.actorPickerRows.map((row) => ({
        ...row,
        selected: row.type === "actor" && row.id === selectedActorId
      }))
    };
  }

  async _onFirstRender(context, options) {
    await super._onFirstRender(context, options);
    const state = game.settings.get(MODULE_ID, SETTING_KEYS.dashboardState);
    if (state && Object.keys(state).length) this.setPosition(clampDashboardPosition(state));
  }

  async _onRender(context, options) {
    await super._onRender(context, options);
    const search = this.element.querySelector("[name='actorSearch']");
    const pickerSearch = this.element.querySelector("[name='actorPickerSearch']");
    const select = this.element.querySelector("[name='actorId']");
    const picker = this.element.querySelector(".rohr-hierarchical-picker");
    const pickerLabel = this.element.querySelector("[data-selected-actor-label]");

    search?.addEventListener("input", () => {
      const query = search.value.trim().toLocaleLowerCase(game.i18n.lang);
      for (const option of select.options) {
        option.hidden = Boolean(option.value)
          && query.length > 0
          && !option.text.toLocaleLowerCase(game.i18n.lang).includes(query);
      }
      if (select.selectedOptions[0]?.hidden) {
        select.value = "";
        this.selectedActorId = "";
      }
      updateActorControls(this);
    });

    pickerSearch?.addEventListener("input", () => {
      const query = pickerSearch.value.trim().toLocaleLowerCase(game.i18n.lang);
      for (const row of this.element.querySelectorAll("[data-actor-search]")) {
        row.hidden = query.length > 0
          && !row.dataset.actorSearch.toLocaleLowerCase(game.i18n.lang).includes(query);
      }
    });

    for (const radio of this.element.querySelectorAll("[name='hierarchicalActorId']")) {
      radio.addEventListener("change", () => {
        select.value = radio.value;
        this.selectedActorId = radio.value;
        if (pickerLabel) pickerLabel.textContent = radio.dataset.actorLabel;
        if (picker) picker.open = false;
        updateActorControls(this);
      });
    }

    select?.addEventListener("change", () => {
      this.selectedActorId = select.value;
      updateActorControls(this);
    });
    updateActorControls(this);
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
