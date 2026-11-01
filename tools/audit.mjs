// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import fs from "node:fs";

import { fail, listFiles, relative } from "./common.mjs";

const runtimeFiles = listFiles("scripts", (file) => file.endsWith(".mjs"));
const errors = [];
const banned = [
  ["FormApplication", "ApplicationV1 FormApplication"],
  ["new Dialog(", "ApplicationV1 Dialog"],
  ["Dialog.confirm(", "legacy Dialog.confirm"],
  ["mergeObject(", "deprecated mergeObject"],
  ["duplicate(", "deprecated duplicate"],
  ["render(true)", "ApplicationV1 render(boolean)"],
  ["runyth-rules-core", "retired Runyth Rules Core identity"],
  ["eval(", "dynamic eval"],
  ["new Function(", "dynamic Function constructor"],
  ["TODO", "unfinished TODO marker"],
  ["FIXME", "unfinished FIXME marker"]
];

for (const file of runtimeFiles) {
  const name = relative(file);
  const text = fs.readFileSync(file, "utf8");
  for (const [needle, label] of banned) {
    if (text.includes(needle)) errors.push(`${name}: contains ${label}.`);
  }
  if (text.includes("innerHTML =")) errors.push(`${name}: direct innerHTML assignment is prohibited.`);
  for (const match of text.matchAll(/\.(_[A-Za-z][A-Za-z0-9_]*)/g)) {
    const method = match[1];
    const allowedOverrides = new Set(["_prepareContext", "_onFirstRender", "_onRender"]);
    if (!allowedOverrides.has(method)) errors.push(`${name}: private API access ${method} is prohibited.`);
  }
}

const main = fs.readFileSync("scripts/main.mjs", "utf8");
if (!main.includes('Hooks.on("dnd5e.preUseActivity"')) errors.push("Arcane Void activity hook is missing.");
if (!main.includes('Hooks.on("dnd5e.restCompleted"')) errors.push("Long-rest reset hook is missing.");
if (!main.includes('game.modules.get(CORE_MODULE_ID)')) errors.push("Runyth Order API integration is missing.");
const content = fs.readFileSync("scripts/content.mjs", "utf8");
if (!content.includes('"runyth-order":')) errors.push("Canonical flags.runyth-order.source namespace is missing.");
const template = fs.readFileSync("templates/dashboard.hbs", "utf8");
if (/language|locale/i.test(template)) errors.push("Language switching must not consume dashboard space.");
if (template.includes("{{#each actorPickerRows}}")) errors.push("Hierarchical Actor rows are rendered eagerly.");
const dashboard = fs.readFileSync("scripts/apps/dashboard.mjs", "utf8");
if (!dashboard.includes("createDocumentFragment")) errors.push("Hierarchical Actor rows are not assembled off-DOM.");
if (!dashboard.includes("forEachChunked")) errors.push("Large picker DOM work does not yield cooperatively.");
if (!dashboard.includes("createAnimationFrameThrottle")) errors.push("Picker search is not animation-frame throttled.");
if (/querySelectorAll\([^)]*hierarchicalActorId[^)]*\)[\s\S]*addEventListener/u.test(dashboard)) {
  errors.push("Hierarchical Actor rows use per-entry event listeners instead of delegation.");
}
const service = fs.readFileSync("scripts/services/foundry-service.mjs", "utf8");
if (!service.includes("Item.createDocuments") || !service.includes("Item.updateDocuments")) {
  errors.push("World content import does not use batched document writes.");
}

fail(errors, "Static API and security audit failed:");
if (!errors.length) console.log(`Static audit passed for ${runtimeFiles.length} runtime modules.`);
