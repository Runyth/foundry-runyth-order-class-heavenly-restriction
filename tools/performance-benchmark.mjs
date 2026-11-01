// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import { performance } from "node:perf_hooks";

import {
  buildActorPickerRows,
  createActorFolderChoices,
  filterActorsForPicker
} from "../scripts/actor-selection.mjs";

const folderCount = 500;
const actorCount = 5_000;
const folders = Array.from({ length: folderCount }, (_, index) => ({
  id: `folder-${index}`,
  name: `Folder ${String(index).padStart(4, "0")}`,
  type: "Actor",
  folder: index < 4 ? null : `folder-${Math.floor((index - 1) / 4)}`
}));
const actors = Array.from({ length: actorCount }, (_, index) => ({
  id: `actor-${index}`,
  name: `Actor ${String(index).padStart(5, "0")}`,
  type: "character",
  folder: `folder-${index % folderCount}`,
  items: [{
    type: "class",
    name: "Fighter",
    identifier: "fighter",
    system: { levels: (index % 20) + 1 }
  }],
  system: { details: { level: (index % 20) + 1 } }
}));

function measure(name, operation) {
  const started = performance.now();
  const result = operation();
  return { name, milliseconds: performance.now() - started, result };
}

const filtering = measure("filterActorsForPicker", () => filterActorsForPicker(actors, folders, {
  folderId: "folder-1",
  recursive: true,
  nameRegex: "Actor",
  locale: "en"
}));
const rows = measure("buildActorPickerRows", () => buildActorPickerRows(
  filtering.result.actors,
  folders,
  { rootFolderId: "folder-1", locale: "en" }
));
const choices = measure("createActorFolderChoices", () => createActorFolderChoices(folders));
const totalMilliseconds = filtering.milliseconds + rows.milliseconds + choices.milliseconds;
const thresholdMilliseconds = 2_000;

const report = {
  fixture: { actorCount, folderCount },
  results: {
    filterActorsForPickerMs: Number(filtering.milliseconds.toFixed(3)),
    buildActorPickerRowsMs: Number(rows.milliseconds.toFixed(3)),
    createActorFolderChoicesMs: Number(choices.milliseconds.toFixed(3)),
    totalMs: Number(totalMilliseconds.toFixed(3)),
    selectedActors: filtering.result.actors.length,
    rows: rows.result.length,
    choices: Object.keys(choices.result).length
  },
  thresholdMilliseconds,
  passed: totalMilliseconds < thresholdMilliseconds
};

console.log(JSON.stringify(report, null, 2));
if (!report.passed) process.exitCode = 1;
