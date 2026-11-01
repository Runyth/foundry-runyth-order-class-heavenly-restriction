// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export function readJson(relativePath) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, relativePath), "utf8"));
}

export function listFiles(relativeDirectory, predicate = () => true) {
  const directory = path.join(ROOT, relativeDirectory);
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => path.join(entry.parentPath, entry.name))
    .filter(predicate);
}

export function relative(filePath) {
  return path.relative(ROOT, filePath).replaceAll(path.sep, "/");
}

export function fail(errors, heading) {
  if (!errors.length) return;
  console.error(heading);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
}

export function flattenObject(value, prefix = "", result = new Set()) {
  for (const [key, child] of Object.entries(value)) {
    const next = prefix ? `${prefix}.${key}` : key;
    if (child && typeof child === "object" && !Array.isArray(child)) flattenObject(child, next, result);
    else result.add(next);
  }
  return result;
}
