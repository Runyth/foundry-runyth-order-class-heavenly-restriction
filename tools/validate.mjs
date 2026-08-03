import fs from "node:fs";
import path from "node:path";

import { CONTENT_PACKAGE, validateContentPackage } from "../scripts/content.mjs";
import { MODULE_ID, MODULE_TITLE, MODULE_VERSION } from "../scripts/constants.mjs";
import { ROOT, fail, flattenObject, readJson } from "./common.mjs";

const errors = [];
const manifest = readJson("module.json");
const packageJson = readJson("package.json");
const locale = readJson("lang/en.json");
const data = readJson("data/heavenly-restriction.json");

if (manifest.id !== MODULE_ID) errors.push("module.json id does not match MODULE_ID.");
if (manifest.title !== MODULE_TITLE) errors.push("module.json title does not match MODULE_TITLE.");
if (manifest.version !== MODULE_VERSION || packageJson.version !== MODULE_VERSION) errors.push("Version values are not aligned.");
if (manifest.compatibility?.minimum !== "13" || manifest.compatibility?.maximum !== "13") errors.push("Foundry compatibility must be v13-only.");
const dnd5e = manifest.relationships?.systems?.find((entry) => entry.id === "dnd5e");
if (!dnd5e || dnd5e.compatibility?.minimum !== "5.2.0") errors.push("D&D 5e 5.2+ system relationship is missing.");
const core = manifest.relationships?.requires?.find((entry) => entry.id === "runyth-order");
if (!core || core.compatibility?.minimum !== "1.0.3") errors.push("Runyth Order 1.0.3+ requirement is missing.");
if (data.moduleId !== MODULE_ID || data.subclassId !== "heavenly-restriction") errors.push("Static data identity is invalid.");

for (const referenced of [...manifest.esmodules, ...manifest.styles, ...manifest.languages.map((entry) => entry.path)]) {
  if (!fs.existsSync(path.join(ROOT, referenced))) errors.push(`Manifest reference does not exist: ${referenced}`);
}
for (const required of ["templates/dashboard.hbs", "LICENSE"]) {
  if (!fs.existsSync(path.join(ROOT, required))) errors.push(`Required runtime file does not exist: ${required}`);
}

const contentResult = validateContentPackage(CONTENT_PACKAGE);
errors.push(...contentResult.errors.map((error) => `Content: ${error}`));

const localeKeys = flattenObject(locale);
const template = fs.readFileSync(path.join(ROOT, "templates/dashboard.hbs"), "utf8");
const templateKeys = [...template.matchAll(/localize\s+"([^"]+)"/g)].map((match) => match[1]);
for (const key of templateKeys) {
  if (!localeKeys.has(key)) errors.push(`Missing English localisation key: ${key}`);
}

const source = fs.readFileSync(path.join(ROOT, "scripts/content.mjs"), "utf8");
for (const phrase of [
  "cannot cast spells by any means",
  "cannot use Spell Scrolls",
  "one additional Reaction every round",
  "Resistance to all damage until the start of your next turn"
]) {
  if (!source.includes(phrase)) errors.push(`Source-fidelity phrase missing: ${phrase}`);
}

fail(errors, "Validation gate failed:");
if (!errors.length) console.log(`Validation gate passed: manifest, localisation, content, and dependency contracts are valid.`);
