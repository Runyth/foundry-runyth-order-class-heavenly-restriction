// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
export const MODULE_ID = "runyth-order-class-heavenly-restriction";
export const MODULE_TITLE = "Runyth Order: Class Heavenly Restriction";
export const MODULE_VERSION = "1.0.5";
export const PUBLIC_REPOSITORY = "foundry-runyth-order-class-heavenly-restriction";
export const CORE_MODULE_ID = "runyth-order";
export const CORE_API_VERSION = "1.0.0";
export const PROVIDER_NAMING = Object.freeze({
  orderName: "Runyth Order",
  moduleKind: "Class",
  contentName: "Heavenly Restriction",
  canonicalTitle: "Runyth Order: Class Heavenly Restriction"
});
export const PROVIDER_ID = "runyth-order-class-heavenly-restriction";
export const SOURCE_SCHEMA_VERSION = 1;
export const CONTENT_FOLDER_DEFAULT = "Runyth Order: Heavenly Restriction";

export const FEATURE_LEVELS = Object.freeze({
  "arcane-void": 3,
  "superhuman-physique": 3,
  "arcane-interference": 3,
  "arcane-rejection": 7,
  "perfect-parry": 10,
  "heavenly-awareness": 15,
  "absolute-restriction": 18
});

export const SETTING_KEYS = Object.freeze({
  dashboardState: "dashboardState",
  contentFolderName: "contentFolderName",
  confirmationRequired: "confirmationRequired",
  automationWarnings: "automationWarnings",
  autoSyncActorFeatures: "autoSyncActorFeatures",
  hierarchicalActorPicker: "hierarchicalActorPicker",
  actorNameRegex: "actorNameRegex",
  actorFolderId: "actorFolderId",
  actorFolderRecursive: "actorFolderRecursive",
  debugLogging: "debugLogging",
  operationLog: "operationLog"
});
