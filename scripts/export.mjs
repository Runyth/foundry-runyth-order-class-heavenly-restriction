// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import { MODULE_ID, MODULE_TITLE, MODULE_VERSION } from "./constants.mjs";
import { validateContentPackage } from "./content.mjs";

export function createExportEnvelope(contentPackage, environment = {}) {
  return {
    schemaVersion: 1,
    exportedAt: environment.exportedAt ?? new Date().toISOString(),
    module: {
      id: MODULE_ID,
      title: MODULE_TITLE,
      version: MODULE_VERSION
    },
    environment: {
      foundryVersion: environment.foundryVersion ?? "unknown",
      systemId: "dnd5e",
      systemVersion: environment.systemVersion ?? "unknown"
    },
    content: structuredClone(contentPackage)
  };
}

export function validateExportEnvelope(envelope) {
  const errors = [];
  if (envelope?.schemaVersion !== 1) errors.push("Unsupported export schemaVersion.");
  if (envelope?.module?.id !== MODULE_ID) errors.push("Export belongs to another module.");
  const contentResult = validateContentPackage(envelope?.content);
  errors.push(...contentResult.errors.map((error) => `content: ${error}`));
  return { valid: errors.length === 0, errors };
}
