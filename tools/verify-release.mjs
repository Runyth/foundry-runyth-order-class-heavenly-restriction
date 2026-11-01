// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import fs from "node:fs";
import path from "node:path";

import { MODULE_ID, MODULE_VERSION } from "../scripts/constants.mjs";
import { ROOT, fail } from "./common.mjs";

const root = path.join(ROOT, "dist", MODULE_ID);
const errors = [];
if (!fs.existsSync(root)) errors.push("Build output is missing; run npm run build first.");
else {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "module.json"), "utf8"));
  if (manifest.id !== MODULE_ID || manifest.version !== MODULE_VERSION) errors.push("Built manifest identity or version is invalid.");
  const allowed = new Set(["LICENSE", "data", "lang", "module.json", "scripts", "styles", "templates"]);
  for (const entry of fs.readdirSync(root)) {
    if (!allowed.has(entry)) errors.push(`Unexpected installer entry: ${entry}`);
  }
  for (const forbidden of ["tests", "tools", "docs", ".git", "package.json", "package-lock.json"]) {
    if (fs.existsSync(path.join(root, forbidden))) errors.push(`Developer-only content leaked into installer: ${forbidden}`);
  }
  const main = path.join(root, manifest.esmodules[0]);
  if (!fs.existsSync(main)) errors.push("Built entry module is missing.");
  if (!fs.existsSync(path.join(root, "scripts/performance.mjs"))) errors.push("Performance helpers are missing from the installer.");
}

fail(errors, "Release verification failed:");
if (!errors.length) console.log("Release verification passed: installer contains only runtime files.");
