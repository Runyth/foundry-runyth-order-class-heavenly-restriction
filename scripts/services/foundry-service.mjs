// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import {
  CONTENT_FOLDER_DEFAULT,
  MODULE_ID,
  MODULE_VERSION,
  SETTING_KEYS
} from "../constants.mjs";
import {
  CONTENT_PACKAGE,
  createFeatureSource,
  createSubclassSource,
  createWorldItemSources,
  validateContentPackage
} from "../content.mjs";
import { createExportEnvelope, validateExportEnvelope } from "../export.mjs";
import {
  calculateProficiencyBonus,
  computeArcaneInterferenceDc,
  consumeResource,
  createResourceState,
  getUnlockedFeatureIds,
  synchroniseResourceState
} from "../rules.mjs";
import { logger } from "../logger.mjs";
import {
  buildActorPickerRows,
  filterActorsForPicker,
  getActorClassProfile,
  getClassIdentifier
} from "../actor-selection.mjs";

let dashboardRevision = 0;
let dashboardSnapshot = null;

export function invalidateDashboardContext() {
  dashboardRevision += 1;
  dashboardSnapshot = null;
}

function localize(key, data = {}) {
  return game.i18n.format(`${MODULE_ID}.${key}`, data);
}

export function assertGameMaster() {
  if (!game.user?.isGM) throw new Error(localize("Errors.GameMasterRequired"));
}

function assertActorControl(actor) {
  if (!actor) throw new Error(localize("Errors.ActorNotFound"));
  if (!actor.isOwner && !game.user?.isGM) throw new Error(localize("Errors.ActorPermission"));
}

function sourceContentId(document) {
  return document.getFlag?.(MODULE_ID, "contentId")
    ?? document.flags?.[MODULE_ID]?.contentId
    ?? document.flags?.["runyth-order"]?.source?.contentId
    ?? null;
}

function isModuleDocument(document) {
  return document.flags?.["runyth-order"]?.source?.moduleId === MODULE_ID;
}

export function shouldSynchroniseActorFromItem(item) {
  if (item?.type === "class") return getClassIdentifier(item) === "fighter";
  if (item?.type !== "subclass") return false;
  return isModuleDocument(item) && sourceContentId(item) === CONTENT_PACKAGE.subclass.id;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

async function appendOperation(action, details = {}) {
  const current = game.settings.get(MODULE_ID, SETTING_KEYS.operationLog) ?? [];
  const next = [
    {
      at: new Date().toISOString(),
      userId: game.user.id,
      userName: game.user.name,
      action,
      details
    },
    ...current
  ].slice(0, 50);
  await game.settings.set(MODULE_ID, SETTING_KEYS.operationLog, next);
  invalidateDashboardContext();
}

export function getFighterLevel(actor) {
  return getActorClassProfile(actor).fighterLevel;
}

export function getActorProficiency(actor) {
  const prepared = Number(actor?.system?.attributes?.prof);
  return Number.isFinite(prepared) && prepared > 0
    ? prepared
    : calculateProficiencyBonus(getFighterLevel(actor));
}

export function isActorInstalled(actor) {
  return actor?.getFlag(MODULE_ID, "installed") === true;
}

function getManagedWorldItems() {
  return game.items.filter(isModuleDocument);
}

async function ensureContentFolder() {
  const configured = game.settings.get(MODULE_ID, SETTING_KEYS.contentFolderName)?.trim();
  const name = configured || CONTENT_FOLDER_DEFAULT;
  const existing = game.folders.find((folder) => folder.type === "Item" && folder.name === name && !folder.folder);
  return existing ?? foundry.documents.Folder.create({ name, type: "Item", sorting: "a" });
}

async function upsertItemBatch(entries, existingByContentId, folderId) {
  const createSources = [];
  const updateSources = [];
  for (const entry of entries) {
    const prepared = { ...entry.source, folder: folderId };
    const existing = existingByContentId.get(entry.contentId);
    if (existing) updateSources.push({ _id: existing.id, ...prepared });
    else createSources.push(prepared);
  }

  const updatedDocuments = updateSources.length
    ? await foundry.documents.Item.updateDocuments(updateSources, { diff: false, recursive: false })
    : [];
  const createdDocuments = createSources.length
    ? await foundry.documents.Item.createDocuments(createSources)
    : [];
  const documentsByContentId = new Map(
    [...updatedDocuments, ...createdDocuments].map((document) => [sourceContentId(document), document])
  );
  return {
    documentsByContentId,
    created: createdDocuments.length,
    updated: updatedDocuments.length
  };
}

export async function importWorldContent(contentPackage = CONTENT_PACKAGE) {
  assertGameMaster();
  const validation = validateContentPackage(contentPackage);
  if (!validation.valid) throw new Error(validation.errors.join(" "));

  const folder = await ensureContentFolder();
  const existingByContentId = new Map(getManagedWorldItems().map((item) => [sourceContentId(item), item]));
  const featureBatch = await upsertItemBatch(
    contentPackage.subclass.features.map((feature) => ({
      contentId: feature.id,
      source: createFeatureSource(feature)
    })),
    existingByContentId,
    folder.id
  );
  const itemUuidByContentId = Object.fromEntries(
    contentPackage.subclass.features.map((feature) => [
      feature.id,
      featureBatch.documentsByContentId.get(feature.id).uuid
    ])
  );
  const subclassBatch = await upsertItemBatch([{
    contentId: contentPackage.subclass.id,
    source: createSubclassSource(contentPackage, itemUuidByContentId)
  }], existingByContentId, folder.id);
  const created = featureBatch.created + subclassBatch.created;
  const updated = featureBatch.updated + subclassBatch.updated;

  await appendOperation("importWorldContent", { created, updated });
  return { created, updated, folderId: folder.id };
}

export async function deleteWorldContent() {
  assertGameMaster();
  const items = getManagedWorldItems();
  if (items.length) await foundry.documents.Item.deleteDocuments(items.map((item) => item.id));
  await appendOperation("deleteWorldContent", { deleted: items.length });
  return { deleted: items.length };
}

export function createWorldExport() {
  assertGameMaster();
  const envelope = createExportEnvelope(CONTENT_PACKAGE, {
    foundryVersion: game.version,
    systemVersion: game.system.version
  });
  envelope.worldState = {
    importedItems: getManagedWorldItems().map((item) => ({
      contentId: sourceContentId(item),
      name: item.name,
      uuid: item.uuid
    })),
    actorInstallations: game.actors
      .filter(isActorInstalled)
      .map((actor) => ({ actorId: actor.id, actorName: actor.name, fighterLevel: getFighterLevel(actor) }))
  };
  return envelope;
}

export function downloadJson(data, filename) {
  const blob = new Blob([`${JSON.stringify(data, null, 2)}\n`], { type: "application/json" });
  const href = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = href;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(href);
}

export async function importExportEnvelope(envelope) {
  assertGameMaster();
  const result = validateExportEnvelope(envelope);
  if (!result.valid) throw new Error(result.errors.join(" "));
  return importWorldContent(envelope.content);
}

function managedEmbeddedItems(actor) {
  return actor.items.filter(isModuleDocument);
}

async function setActorInstallationFlags(actor, ability, resources) {
  await actor.update({
    [`flags.${MODULE_ID}.installed`]: true,
    [`flags.${MODULE_ID}.installedVersion`]: MODULE_VERSION,
    [`flags.${MODULE_ID}.interferenceAbility`]: ability,
    [`flags.${MODULE_ID}.resources`]: resources
  });
}

export async function installOnActor(actor, ability = "str") {
  assertActorControl(actor);
  const level = getFighterLevel(actor);
  if (level < 3) throw new Error(localize("Errors.FighterLevel", { level }));
  if (!["str", "dex"].includes(ability)) throw new Error(localize("Errors.Ability"));

  const existingIds = new Set(managedEmbeddedItems(actor).map(sourceContentId));
  const unlockedIds = getUnlockedFeatureIds(level);
  const sources = [];

  if (!existingIds.has(CONTENT_PACKAGE.subclass.id)) {
    const subclass = createSubclassSource(CONTENT_PACKAGE, {});
    subclass.system.advancement = [];
    sources.push(subclass);
  }

  for (const featureData of CONTENT_PACKAGE.subclass.features) {
    if (unlockedIds.includes(featureData.id) && !existingIds.has(featureData.id)) {
      sources.push(createFeatureSource(featureData));
    }
  }

  if (sources.length) await actor.createEmbeddedDocuments("Item", sources);
  const proficiency = getActorProficiency(actor);
  const currentResources = actor.getFlag(MODULE_ID, "resources");
  await setActorInstallationFlags(actor, ability, currentResources ?? createResourceState(proficiency, level));
  await syncActorFeatures(actor);
  await appendOperation("installOnActor", { actorId: actor.id, actorName: actor.name, ability });
  return { actorId: actor.id, created: sources.length, level };
}

export async function syncActorFeatures(actor) {
  assertActorControl(actor);
  if (!isActorInstalled(actor)) return { created: 0, deleted: 0 };
  const level = getFighterLevel(actor);
  const unlockedIds = new Set(getUnlockedFeatureIds(level));
  const managed = managedEmbeddedItems(actor);
  const existingIds = new Set(managed.map(sourceContentId));
  const createSources = [];

  if (!existingIds.has(CONTENT_PACKAGE.subclass.id)) {
    const subclass = createSubclassSource(CONTENT_PACKAGE, {});
    subclass.system.advancement = [];
    createSources.push(subclass);
  }

  for (const featureData of CONTENT_PACKAGE.subclass.features) {
    if (unlockedIds.has(featureData.id) && !existingIds.has(featureData.id)) {
      createSources.push(createFeatureSource(featureData));
    }
  }

  const deleteIds = managed
    .filter((item) => {
      const id = sourceContentId(item);
      return id !== CONTENT_PACKAGE.subclass.id && !unlockedIds.has(id);
    })
    .map((item) => item.id);

  if (createSources.length) await actor.createEmbeddedDocuments("Item", createSources);
  if (deleteIds.length) await actor.deleteEmbeddedDocuments("Item", deleteIds);

  const proficiency = getActorProficiency(actor);
  const resources = synchroniseResourceState(
    actor.getFlag(MODULE_ID, "resources"),
    proficiency,
    level
  );
  await actor.setFlag(MODULE_ID, "resources", resources);
  invalidateDashboardContext();
  return { created: createSources.length, deleted: deleteIds.length };
}

export async function uninstallFromActor(actor) {
  assertActorControl(actor);
  const items = managedEmbeddedItems(actor);
  if (items.length) await actor.deleteEmbeddedDocuments("Item", items.map((item) => item.id));
  const effects = actor.effects.filter((effect) => effect.getFlag(MODULE_ID, "absoluteRestriction") === true);
  if (effects.length) await actor.deleteEmbeddedDocuments("ActiveEffect", effects.map((effect) => effect.id));
  await actor.update({ [`flags.-=${MODULE_ID}`]: null });
  await appendOperation("uninstallFromActor", { actorId: actor.id, actorName: actor.name });
  return { deletedItems: items.length, deletedEffects: effects.length };
}

export async function resetActorResources(actor) {
  assertActorControl(actor);
  if (!isActorInstalled(actor)) return false;
  await actor.setFlag(
    MODULE_ID,
    "resources",
    createResourceState(getActorProficiency(actor), getFighterLevel(actor))
  );
  logger.debug("Reset resources", actor.name);
  return true;
}

function assertFeatureUnlocked(actor, featureId) {
  const minimumLevel = CONTENT_PACKAGE.subclass.features.find((feature) => feature.id === featureId)?.level;
  const level = getFighterLevel(actor);
  if (!minimumLevel || level < minimumLevel) {
    throw new Error(localize("Errors.FeatureLevel", { level: minimumLevel ?? 0 }));
  }
  const installed = managedEmbeddedItems(actor).some((item) => sourceContentId(item) === featureId);
  if (!installed) throw new Error(localize("Errors.FeatureMissing"));
}

async function withConsumedActorResource(actor, key, featureId, operation) {
  assertActorControl(actor);
  if (!isActorInstalled(actor)) throw new Error(localize("Errors.SubclassNotInstalled"));
  assertFeatureUnlocked(actor, featureId);
  const previousState = structuredClone(
    actor.getFlag(MODULE_ID, "resources")
      ?? createResourceState(getActorProficiency(actor), getFighterLevel(actor))
  );
  const result = consumeResource(previousState, key);
  if (!result.consumed) throw new Error(localize("Errors.NoUses"));
  await actor.setFlag(MODULE_ID, "resources", result.state);
  try {
    return await operation(result.state[key]);
  } catch (error) {
    await actor.setFlag(MODULE_ID, "resources", previousState);
    throw error;
  }
}

export async function useArcaneInterference(actor) {
  return withConsumedActorResource(
    actor,
    "arcaneInterference",
    "arcane-interference",
    async (remaining) => {
      const ability = actor.getFlag(MODULE_ID, "interferenceAbility") ?? "str";
      const modifier = Number(actor.system?.abilities?.[ability]?.mod ?? 0);
      const proficiency = getActorProficiency(actor);
      const dc = computeArcaneInterferenceDc(proficiency, modifier);
      const content = `<section class="rohr-chat-card"><h3>${escapeHtml(localize("Features.ArcaneInterference"))}</h3><p>${escapeHtml(localize("Chat.ArcaneInterference", { dc, proficiency }))}</p><p>${escapeHtml(localize("Chat.RemainingUses", { value: remaining.value, max: remaining.max }))}</p></section>`;
      await foundry.documents.ChatMessage.create({
        speaker: foundry.documents.ChatMessage.getSpeaker({ actor }),
        content,
        flags: { [MODULE_ID]: { feature: "arcane-interference", dc } }
      });
      return { dc, remaining };
    }
  );
}

export async function usePerfectParry(actor) {
  return withConsumedActorResource(
    actor,
    "perfectParry",
    "perfect-parry",
    async (remaining) => {
      const rollData = actor.getRollData();
      const roll = await new foundry.dice.Roll("1d10 + @prof + @abilities.str.mod", rollData).evaluate();
      await roll.toMessage({
        speaker: foundry.documents.ChatMessage.getSpeaker({ actor }),
        flavor: localize("Chat.PerfectParry", { actor: actor.name })
      });
      return { total: roll.total, remaining };
    }
  );
}

export async function activateAbsoluteRestriction(actor) {
  return withConsumedActorResource(
    actor,
    "absoluteRestriction",
    "absolute-restriction",
    async (remaining) => {
      const existing = actor.effects.find((effect) => effect.getFlag(MODULE_ID, "absoluteRestriction") === true);
      if (existing) await existing.delete();
      const effect = await actor.createEmbeddedDocuments("ActiveEffect", [{
        name: localize("Features.AbsoluteRestriction"),
        img: "icons/magic/control/buff-strength-muscle-damage-orange.webp",
        origin: actor.uuid,
        disabled: false,
        duration: { seconds: 60, rounds: 10 },
        changes: ["walk", "climb", "fly", "swim", "burrow"].map((type) => ({
          key: `system.attributes.movement.${type}`,
          mode: 1,
          value: "2",
          priority: 20
        })),
        flags: {
          [MODULE_ID]: { absoluteRestriction: true },
          "runyth-order": {
            source: {
              moduleId: MODULE_ID,
              providerId: MODULE_ID,
              version: MODULE_VERSION,
              schemaVersion: 1,
              contentId: "absolute-restriction-effect"
            }
          }
        }
      }]);
      const content = `<section class="rohr-chat-card"><h3>${escapeHtml(localize("Features.AbsoluteRestriction"))}</h3><p>${escapeHtml(localize("Chat.AbsoluteRestriction"))}</p><p>${escapeHtml(localize("Chat.RemainingUses", { value: remaining.value, max: remaining.max }))}</p></section>`;
      try {
        await foundry.documents.ChatMessage.create({
          speaker: foundry.documents.ChatMessage.getSpeaker({ actor }),
          content
        });
      } catch (error) {
        logger.warn("Absolute Restriction was activated, but its chat reminder could not be created.", error);
      }
      return { effect: effect[0], remaining };
    }
  );
}

function actorDashboardData(actor) {
  const profile = getActorClassProfile(actor);
  return {
    id: actor.id,
    name: actor.name,
    ...profile,
    classSummary: profile.classSummary || localize("Dashboard.NoClass"),
    installed: isActorInstalled(actor),
    interferenceAbility: actor.getFlag(MODULE_ID, "interferenceAbility") ?? "str"
  };
}

function createDashboardSnapshot() {
  const availableActors = game.actors
    .filter((actor) => actor.type === "character" && (actor.isOwner || game.user.isGM));
  const hierarchicalActorPicker = game.settings.get(
    MODULE_ID,
    SETTING_KEYS.hierarchicalActorPicker
  ) === true;
  const actorFolderId = hierarchicalActorPicker
    ? String(game.settings.get(MODULE_ID, SETTING_KEYS.actorFolderId) ?? "")
    : "";
  const actorFolderRecursive = game.settings.get(
    MODULE_ID,
    SETTING_KEYS.actorFolderRecursive
  ) !== false;
  const actorNameRegex = hierarchicalActorPicker
    ? String(game.settings.get(MODULE_ID, SETTING_KEYS.actorNameRegex) ?? "")
    : "";
  const filtered = hierarchicalActorPicker
    ? filterActorsForPicker(availableActors, game.folders, {
        folderId: actorFolderId,
        recursive: actorFolderRecursive,
        nameRegex: actorNameRegex,
        locale: game.i18n.lang
      })
    : { actors: availableActors, folderMissing: false, regexError: null };
  const actors = filtered.actors
    .map(actorDashboardData)
    .sort((a, b) => a.name.localeCompare(b.name, game.i18n.lang));
  const actorDataById = new Map(actors.map((actor) => [actor.id, actor]));
  const managed = getManagedWorldItems();

  return {
    gameReference: game,
    revision: dashboardRevision,
    filteredActors: filtered.actors,
    actorDataById,
    actorFolderId,
    actorPickerRows: null,
    context: Object.freeze({
      actors: Object.freeze(actors),
      hierarchicalActorPicker,
      actorFilterWarning: filtered.regexError
        ? localize("Dashboard.InvalidRegex", { error: filtered.regexError })
        : filtered.folderMissing
          ? localize("Dashboard.MissingActorFolder")
          : null,
      importedCount: managed.length,
      expectedCount: 8,
      worldContentComplete: managed.length === 8,
      foundryVersion: game.version,
      systemVersion: game.system.version,
      coreActive: game.modules.get("runyth-order")?.active === true,
      operationLog: Object.freeze([...(game.settings.get(MODULE_ID, SETTING_KEYS.operationLog) ?? [])])
    })
  };
}

function currentDashboardSnapshot() {
  if (
    !dashboardSnapshot
    || dashboardSnapshot.gameReference !== game
    || dashboardSnapshot.revision !== dashboardRevision
  ) {
    dashboardSnapshot = createDashboardSnapshot();
  }
  return dashboardSnapshot;
}

export function getDashboardActorPickerRows() {
  const snapshot = currentDashboardSnapshot();
  if (!snapshot.context.hierarchicalActorPicker) return [];
  if (!snapshot.actorPickerRows) {
    snapshot.actorPickerRows = Object.freeze(buildActorPickerRows(snapshot.filteredActors, game.folders, {
      rootFolderId: snapshot.actorFolderId,
      locale: game.i18n.lang,
      actorProfiles: snapshot.actorDataById
    }).map((row) => row.type === "actor"
      ? Object.freeze({ ...row, ...snapshot.actorDataById.get(row.id), isActor: true })
      : Object.freeze({ ...row, isFolder: true })));
  }
  return snapshot.actorPickerRows;
}

export function getDashboardContext(options = {}) {
  const includeActorPickerRows = options.includeActorPickerRows !== false;
  const snapshot = currentDashboardSnapshot();
  return {
    ...snapshot.context,
    actorPickerRows: includeActorPickerRows ? getDashboardActorPickerRows() : []
  };
}

export function getActorById(actorId) {
  return game.actors.get(actorId) ?? null;
}

export function isBlockedArcaneUse(activity) {
  const item = activity?.item;
  const actor = item?.actor ?? item?.parent;
  if (!actor || !isActorInstalled(actor)) return false;
  if (item.type === "spell") return true;
  if (item.type === "consumable" && item.system?.type?.value === "scroll") return true;
  const requirementFields = [
    item.system?.requirements,
    item.system?.prerequisites?.value,
    item.system?.attunement?.requirements,
    item.system?.attunementRequirements
  ];
  return requirementFields.some((value) => String(value ?? "").toLowerCase().includes("spellcaster"));
}

export async function handleLongRest(actor, result) {
  const isLongRest = result?.longRest === true || result?.type === "long" || result?.restType === "long";
  if (isLongRest) await resetActorResources(actor);
}

export function getContentSourcesForAudit() {
  const uuids = Object.fromEntries(CONTENT_PACKAGE.subclass.features.map((feature) => [feature.id, `Item.${feature.id}`]));
  return createWorldItemSources(CONTENT_PACKAGE, uuids);
}
