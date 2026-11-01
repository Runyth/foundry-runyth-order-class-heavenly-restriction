// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

import { MODULE_ID, MODULE_TITLE, MODULE_VERSION } from "../scripts/constants.mjs";
import { ROOT } from "./common.mjs";
import { scanTree } from "./publication-scan.mjs";

const releaseDirectory = path.join(ROOT, "release");
const testResultsDirectory = path.join(ROOT, "test-results");
const sourceArchiveName = `${MODULE_ID}-v${MODULE_VERSION}-src.zip`;
const installArchiveName = `${MODULE_ID}-v${MODULE_VERSION}-mod.zip`;
const documentationArchiveName = `${MODULE_ID}-v${MODULE_VERSION}-doc.zip`;
const sourceArchive = path.join(releaseDirectory, sourceArchiveName);
const installArchive = path.join(releaseDirectory, installArchiveName);
const documentationArchive = path.join(releaseDirectory, documentationArchiveName);

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: options.cwd ?? ROOT,
    encoding: "utf8",
    stdio: options.capture ? "pipe" : "inherit",
    env: process.env
  });
  if (result.status !== 0) {
    const output = `${result.stdout ?? ""}${result.stderr ?? ""}`;
    throw new Error(`${command} ${args.join(" ")} failed with status ${result.status}.\n${output}`);
  }
  return `${result.stdout ?? ""}${result.stderr ?? ""}`;
}

function writeResult(filename, content) {
  fs.writeFileSync(path.join(testResultsDirectory, filename), content.endsWith("\n") ? content : `${content}\n`);
}

function hashFile(file) {
  return crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
}

function reconstructedGitConfig() {
  const tab = "\t";
  return [
    "[core]",
    `${tab}repositoryformatversion = 0`,
    `${tab}filemode = true`,
    `${tab}bare = false`,
    `${tab}logallrefupdates = false`,
    ""
  ].join("\n");
}

function sanitizeCopiedGit(destination) {
  const gitDir = path.join(destination, ".git");
  fs.writeFileSync(path.join(gitDir, "config"), reconstructedGitConfig());
  fs.rmSync(path.join(gitDir, "hooks"), { recursive: true, force: true });
  fs.rmSync(path.join(gitDir, "opencode"), { force: true });
  fs.rmSync(path.join(gitDir, "logs"), { recursive: true, force: true });
  const configText = fs.readFileSync(path.join(gitDir, "config"), "utf8");
  for (const needle of ["user.", "remote", "signingkey", "extraheader", "gpgsign", "credential", "includepath"]) {
    if (configText.toLowerCase().includes(needle)) {
      throw new Error(`Reconstructed Git config still contains ${needle}.`);
    }
  }
}

function copyRepository(destination) {
  const excludedRoots = new Set(["dist", "node_modules", "release", "test-results", "coverage", ".build", ".staging", ".idea", ".vscode"]);
  fs.cpSync(ROOT, destination, {
    recursive: true,
    filter(source) {
      const relative = path.relative(ROOT, source);
      if (!relative) return true;
      const root = relative.split(path.sep)[0];
      if (root === ".env" || root.startsWith(".env.")) return false;
      return !excludedRoots.has(root) && !relative.endsWith(".DS_Store");
    }
  });
}

function zipDirectory(parent, directoryName, archive) {
  fs.rmSync(archive, { force: true });
  run("zip", ["-q", "-X", "-r", archive, directoryName], { cwd: parent });
}

function verifyArchive(archive, expectedRoot, { required = [], forbidden = [] } = {}) {
  const listing = run("unzip", ["-Z1", archive], { capture: true });
  const entries = listing.trim().split("\n").filter(Boolean);
  if (!entries.length || entries.some((entry) => !entry.startsWith(`${expectedRoot}/`))) {
    throw new Error(`${path.basename(archive)} has an invalid top-level layout.`);
  }
  for (const requiredEntry of required) {
    if (!entries.includes(`${expectedRoot}/${requiredEntry}`)) {
      throw new Error(`${path.basename(archive)} is missing ${requiredEntry}.`);
    }
  }
  for (const forbiddenEntry of forbidden) {
    if (entries.some((entry) => entry.startsWith(`${expectedRoot}/${forbiddenEntry}`))) {
      throw new Error(`${path.basename(archive)} contains forbidden content: ${forbiddenEntry}.`);
    }
  }
  const temporary = fs.mkdtempSync(path.join(os.tmpdir(), `${MODULE_ID}-verify-`));
  try {
    run("unzip", ["-q", archive, "-d", temporary]);
    const extractedRoot = path.join(temporary, expectedRoot);
    if (!fs.existsSync(extractedRoot)) {
      throw new Error(`${path.basename(archive)} did not extract the expected root directory.`);
    }
    const pending = [extractedRoot];
    while (pending.length) {
      const current = pending.pop();
      for (const directoryEntry of fs.readdirSync(current, { withFileTypes: true })) {
        const fullPath = path.join(current, directoryEntry.name);
        if (directoryEntry.isDirectory()) pending.push(fullPath);
        else if (directoryEntry.isFile() && directoryEntry.name.endsWith(".json")) {
          JSON.parse(fs.readFileSync(fullPath, "utf8"));
        }
      }
    }
  } finally {
    fs.rmSync(temporary, { recursive: true, force: true });
  }
  return listing;
}

fs.rmSync(releaseDirectory, { recursive: true, force: true });
fs.rmSync(testResultsDirectory, { recursive: true, force: true });
fs.mkdirSync(releaseDirectory, { recursive: true });
fs.mkdirSync(testResultsDirectory, { recursive: true });

const qualityOutput = run("npm", ["run", "check"], { capture: true });
writeResult("quality-gates.txt", qualityOutput);
const performanceOutput = run("npm", ["run", "benchmark:performance"], { capture: true });
writeResult("performance-benchmark.txt", performanceOutput);
writeResult("environment.txt", [
  `Release: ${MODULE_TITLE} v${MODULE_VERSION}`,
  `Generated: ${new Date().toISOString()}`,
  `Node: ${process.version}`,
  `npm: ${run("npm", ["--version"], { capture: true }).trim()}`,
  `Platform: ${process.platform} ${process.arch}`
].join("\n"));
writeResult("git-status.txt", run("git", ["status", "--short", "--branch"], { capture: true }));
writeResult("git-history.txt", run("git", ["log", "--oneline", "--decorate", "--graph", "--all"], { capture: true }));
writeResult("git-revision.txt", run("git", ["rev-parse", "HEAD"], { capture: true }));

const staging = fs.mkdtempSync(path.join(os.tmpdir(), `${MODULE_ID}-release-`));
try {
  const sourceRoot = `${MODULE_ID}-v${MODULE_VERSION}-src`;
  const stagedSource = path.join(staging, sourceRoot);
  copyRepository(stagedSource);
  sanitizeCopiedGit(stagedSource);
  const publicationFailures = scanTree(stagedSource, { includeGit: true });
  if (publicationFailures.length) {
    throw new Error(`Publication scan failed:\n${publicationFailures.join("\n")}`);
  }
  zipDirectory(staging, sourceRoot, sourceArchive);

  const installerRoot = path.join(ROOT, "dist", MODULE_ID);
  if (!fs.existsSync(installerRoot)) throw new Error("The runtime build is missing after quality checks.");
  zipDirectory(path.join(ROOT, "dist"), MODULE_ID, installArchive);

  writeResult("source-archive-inventory.txt", verifyArchive(sourceArchive, sourceRoot, {
    required: [".git/HEAD", "module.json", "package.json", "scripts/main.mjs", "scripts/performance.mjs", "tests/content.test.mjs", "tests/performance.test.mjs"],
    forbidden: ["dist/", "node_modules/", "release/", "test-results/"]
  }));
  writeResult("install-archive-inventory.txt", verifyArchive(installArchive, MODULE_ID, {
    required: ["module.json", "scripts/main.mjs", "scripts/performance.mjs", "templates/dashboard.hbs", "templates/getting-started.hbs", "lang/en.json"],
    forbidden: [".git/", "tests/", "tools/", "docs/", "audit/", "reports/", "package.json"]
  }));
  writeResult("pre-documentation-checksums.txt", [
    `${hashFile(sourceArchive)}  ${sourceArchiveName}`,
    `${hashFile(installArchive)}  ${installArchiveName}`
  ].join("\n"));

  const documentationRoot = `${MODULE_ID}-v${MODULE_VERSION}-doc`;
  const documentationStage = path.join(staging, documentationRoot);
  fs.mkdirSync(documentationStage, { recursive: true });
  for (const entry of [
    "README.md",
    "CHANGELOG.md",
    "LICENSE",
    "module.json",
    "package.json",
    "data",
    "lang",
    "docs",
    "audit",
    "reports",
    "source",
    "test-results"
  ]) {
    fs.cpSync(path.join(ROOT, entry), path.join(documentationStage, entry), { recursive: true });
  }
  zipDirectory(staging, documentationRoot, documentationArchive);
  const documentationInventory = verifyArchive(documentationArchive, documentationRoot, {
    required: [
      "CHANGELOG.md",
      "module.json",
      "data/heavenly-restriction.json",
      "lang/en.json",
      "docs/INSTALLATION.md",
      "audit/PERFORMANCE_AUDIT.md",
      "audit/QUALITY_GATE_REPORT.md",
      "reports/RUNTIME_LOG_ANALYSIS.md",
      "reports/TEST_RESULTS.md",
      "source/CANONICAL_CONTENT_PACKAGE.json",
      "test-results/quality-gates.txt",
      "test-results/performance-benchmark.txt"
    ],
    forbidden: [".git/", "scripts/", "tools/", "tests/"]
  });

  const finalChecksums = [sourceArchive, installArchive, documentationArchive]
    .map((file) => `${hashFile(file)}  ${path.basename(file)}`)
    .join("\n");
  const checksumName = `${MODULE_ID}-v${MODULE_VERSION}-SHA256SUMS.txt`;
  fs.writeFileSync(path.join(releaseDirectory, checksumName), `${finalChecksums}\n`);
  fs.writeFileSync(path.join(releaseDirectory, "documentation-archive-inventory.txt"), documentationInventory);

  const metadata = {
    moduleId: MODULE_ID,
    title: MODULE_TITLE,
    version: MODULE_VERSION,
    generatedAt: new Date().toISOString(),
    gitRevision: run("git", ["rev-parse", "HEAD"], { capture: true }).trim(),
    archives: [sourceArchive, installArchive, documentationArchive].map((file) => ({
      filename: path.basename(file),
      bytes: fs.statSync(file).size,
      sha256: hashFile(file)
    }))
  };
  fs.writeFileSync(path.join(releaseDirectory, "release-metadata.json"), `${JSON.stringify(metadata, null, 2)}\n`);
} finally {
  fs.rmSync(staging, { recursive: true, force: true });
}

console.log(`Created release archives in ${path.relative(ROOT, releaseDirectory)}.`);
