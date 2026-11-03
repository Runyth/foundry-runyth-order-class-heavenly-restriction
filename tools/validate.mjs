// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import fs from "node:fs";
import path from "node:path";

import { CONTENT_PACKAGE, validateContentPackage } from "../scripts/content.mjs";
import { MODULE_ID, MODULE_TITLE, MODULE_VERSION, PUBLIC_REPOSITORY } from "../scripts/constants.mjs";
import { ROOT, fail, flattenObject, listFiles, readJson, relative } from "./common.mjs";
import { scanTree } from "./publication-scan.mjs";

const errors = [];
const manifest = readJson("module.json");
const packageJson = readJson("package.json");
const locale = readJson("lang/en.json");
const data = readJson("data/heavenly-restriction.json");
const canonicalSnapshot = readJson("source/CANONICAL_CONTENT_PACKAGE.json");
const itemSourceSnapshot = readJson("source/ITEM_SOURCE_SNAPSHOT.json");
const exportEnvelopeSnapshot = readJson("source/EXPORT_ENVELOPE_EXAMPLE.json");

if (manifest.id !== MODULE_ID) errors.push("module.json id does not match MODULE_ID.");
if (manifest.title !== MODULE_TITLE) errors.push("module.json title does not match MODULE_TITLE.");
if (manifest.version !== MODULE_VERSION || packageJson.version !== MODULE_VERSION) errors.push("Version values are not aligned.");
const publicOrigin = `https://github.com/Runyth/${PUBLIC_REPOSITORY}`;
if (manifest.url !== publicOrigin) errors.push("module.json url must use the public foundry- repository.");
if (manifest.manifest !== `${publicOrigin}/releases/latest/download/module.json`) {
  errors.push("module.json manifest URL must use the public foundry- repository.");
}
if (manifest.download !== `${publicOrigin}/releases/download/v${MODULE_VERSION}/${MODULE_ID}-v${MODULE_VERSION}-mod.zip`) {
  errors.push("module.json download URL must use the public foundry- repository.");
}
if (manifest.authors?.[0]?.name !== "Runyth" || manifest.authors?.[0]?.url !== "https://github.com/Runyth") {
  errors.push("Public author must be Runyth with the organisation URL.");
}
if (packageJson.repository?.url !== `${publicOrigin}.git`) {
  errors.push("package.json repository URL must use the public foundry- repository.");
}
for (const failure of scanTree(ROOT)) errors.push(`Publication: ${failure}`);
if (manifest.compatibility?.minimum !== "13" || manifest.compatibility?.maximum !== "13") errors.push("Foundry compatibility must be v13-only.");
const dnd5e = manifest.relationships?.systems?.find((entry) => entry.id === "dnd5e");
if (!dnd5e
  || dnd5e.compatibility?.minimum !== "5.2.0"
  || dnd5e.compatibility?.verified !== "5.3.3"
  || dnd5e.compatibility?.maximum !== "5.3.99") {
  errors.push("D&D 5e 5.2.0–5.3.99 relationship must be verified against 5.3.3.");
}
const core = manifest.relationships?.requires?.find((entry) => entry.id === "runyth-order");
if (!core || core.compatibility?.minimum !== "1.0.3" || core.compatibility?.verified !== "1.0.5") {
  errors.push("Runyth Order 1.0.3+ requirement verified against 1.0.5 is missing.");
}
const expectedNaming = {
  orderName: "Runyth Order",
  moduleKind: "Class",
  contentName: "Heavenly Restriction",
  canonicalTitle: MODULE_TITLE,
  sourceCodeLicense: "AGPL-3.0-or-later"
};
if (packageJson.license !== "AGPL-3.0-or-later") errors.push("package.json licence must be AGPL-3.0-or-later.");
const licenseText = fs.readFileSync(path.join(ROOT, "LICENSE"), "utf8");
if (!licenseText.includes("GNU AFFERO GENERAL PUBLIC LICENSE")) errors.push("LICENSE must contain the GNU AGPL text.");
for (const sourceFile of listFiles(".", (file) => file.endsWith(".mjs"))) {
  const sourceText = fs.readFileSync(sourceFile, "utf8");
  if (!sourceText.startsWith("// SPDX-License-Identifier: AGPL-3.0-or-later\n")) {
    errors.push(`${relative(sourceFile)} is missing the AGPL SPDX header.`);
  }
}
if (JSON.stringify(manifest.flags?.runyth) !== JSON.stringify(expectedNaming)) {
  errors.push("Runyth Order manifest naming metadata is invalid.");
}
if (data.moduleId !== MODULE_ID || data.subclassId !== "heavenly-restriction") errors.push("Static data identity is invalid.");
if (canonicalSnapshot.module?.version !== MODULE_VERSION) errors.push("Canonical content snapshot has a stale release version.");
if (exportEnvelopeSnapshot.module?.version !== MODULE_VERSION
  || exportEnvelopeSnapshot.content?.module?.version !== MODULE_VERSION) {
  errors.push("Export envelope snapshot has a stale release version.");
}
const itemSourceVersions = new Set();
const collectVersions = (value) => {
  if (Array.isArray(value)) {
    value.forEach(collectVersions);
    return;
  }
  if (!value || typeof value !== "object") return;
  if (value.moduleId === MODULE_ID && typeof value.version === "string") itemSourceVersions.add(value.version);
  Object.values(value).forEach(collectVersions);
};
collectVersions(itemSourceSnapshot);
if (itemSourceVersions.size !== 1 || !itemSourceVersions.has(MODULE_VERSION)) {
  errors.push("Item source snapshot has stale or mixed managed-source versions.");
}

for (const referenced of [...manifest.esmodules, ...manifest.styles, ...manifest.languages.map((entry) => entry.path)]) {
  if (!fs.existsSync(path.join(ROOT, referenced))) errors.push(`Manifest reference does not exist: ${referenced}`);
}
for (const required of ["templates/dashboard.hbs", "templates/getting-started.hbs", "LICENSE"]) {
  if (!fs.existsSync(path.join(ROOT, required))) errors.push(`Required runtime file does not exist: ${required}`);
}

const contentResult = validateContentPackage(CONTENT_PACKAGE);
errors.push(...contentResult.errors.map((error) => `Content: ${error}`));

const localeKeys = flattenObject(locale);
const templates = ["templates/dashboard.hbs", "templates/getting-started.hbs"]
  .map((templatePath) => fs.readFileSync(path.join(ROOT, templatePath), "utf8"))
  .join("\n");
const templateKeys = [...templates.matchAll(/localize\s+"([^"]+)"/g)].map((match) => match[1]);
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

const requiredDocumentation = [
  "README.md",
  "CHANGELOG.md",
  "CONTRIBUTING.md",
  "SECURITY.md",
  "docs/ARCHITECTURE.md",
  "docs/COMPATIBILITY.md",
  "docs/CONTENT_MAPPING.md",
  "docs/INSTALLATION.md",
  "docs/LOCALISATION.md",
  "docs/MANUAL_SMOKE_TEST.md",
  "docs/RELEASE_PROCESS.md",
  "audit/FOUNDRY_V13_AUDIT.md",
  "audit/PERFORMANCE_AUDIT.md",
  "audit/QUALITY_GATE_REPORT.md",
  "reports/INCREMENTAL_BEST_PRACTICE_CHANGELOG.md",
  "reports/RUNTIME_LOG_ANALYSIS.md",
  "source/SOURCE_SPECIFICATION.md"
];
for (const required of requiredDocumentation) {
  if (!fs.existsSync(path.join(ROOT, required))) errors.push(`Required documentation is missing: ${required}`);
}

for (const markdownFile of listFiles(".", (file) => file.endsWith(".md"))) {
  const markdown = fs.readFileSync(markdownFile, "utf8");
  for (const match of markdown.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
    const target = match[1].trim().split("#", 1)[0];
    if (!target || /^(?:https?:|mailto:)/i.test(target)) continue;
    const resolved = path.resolve(path.dirname(markdownFile), decodeURIComponent(target));
    if (!fs.existsSync(resolved)) {
      errors.push(`${relative(markdownFile)} references a missing local file: ${target}`);
    }
  }
}

const readme = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");
if (!readme.includes(MODULE_TITLE) || !readme.includes(MODULE_VERSION)) {
  errors.push("README release identity is incomplete.");
}
const changelog = fs.readFileSync(path.join(ROOT, "CHANGELOG.md"), "utf8");
const changelogSection = /^## (\d+\.\d+\.\d+) — (\d{4}-\d{2}-\d{2})$/m.exec(changelog);
if (!changelogSection || changelogSection[1] !== MODULE_VERSION) {
  errors.push(`CHANGELOG does not contain the canonical dated release section for ${MODULE_VERSION}.`);
}
const ci = fs.readFileSync(path.join(ROOT, ".github/workflows/quality.yml"), "utf8");
if (!ci.includes("- master") || ci.includes("- main")) errors.push("CI must target master and must not target main.");
if (packageJson.scripts?.["package:release"] !== "node tools/package-release.mjs") {
  errors.push("Reproducible release packaging script is not registered.");
}
if (!packageJson.scripts?.check?.includes("benchmark:performance")) {
  errors.push("The standard quality gate must include the performance benchmark.");
}
const mainSource = fs.readFileSync(path.join(ROOT, "scripts/main.mjs"), "utf8");
for (const requiredProviderContract of ["coreApi:", "naming: PROVIDER_NAMING", "capabilities:"]) {
  if (!mainSource.includes(requiredProviderContract)) errors.push(`Provider contract is missing ${requiredProviderContract}`);
}
if (templates.includes("{{#each actorPickerRows}}")) {
  errors.push("The hierarchical Actor picker must not be rendered eagerly in Handlebars.");
}

fail(errors, "Validation gate failed:");
if (!errors.length) console.log(`Validation gate passed: manifest, localisation, content, documentation, and dependency contracts are valid.`);
