// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import fs from "node:fs";
import path from "node:path";

import { MODULE_ID } from "../scripts/constants.mjs";
import { ROOT } from "./common.mjs";

const destination = path.join(ROOT, "dist", MODULE_ID);
fs.rmSync(path.join(ROOT, "dist"), { recursive: true, force: true });
fs.mkdirSync(destination, { recursive: true });

for (const entry of ["module.json", "LICENSE", "scripts", "styles", "templates", "lang", "data"]) {
  fs.cpSync(path.join(ROOT, entry), path.join(destination, entry), { recursive: true });
}

console.log(`Built installable module tree at ${path.relative(ROOT, destination)}.`);
