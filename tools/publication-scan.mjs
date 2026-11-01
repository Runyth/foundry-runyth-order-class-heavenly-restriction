// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import fs from "node:fs";
import path from "node:path";

const composed = (...parts) => parts.join("");

const credentialPatterns = [
  {
    source: "classic platform access token",
    pattern: new RegExp(`${composed("g", "h")}[posr]_[A-Za-z0-9]{20,}`, "u")
  },
  {
    source: "fine-grained platform access token",
    pattern: new RegExp(`${composed("github", "_pat_")}[A-Za-z0-9_]{20,}`, "u")
  },
  {
    source: "machine-account token URL alias",
    pattern: new RegExp(`x-access-${composed("to", "ken")}:[^@\\s]{6,}@`, "iu")
  },
  {
    source: "URL with embedded credentials",
    pattern: new RegExp(`${composed("ht", "tp")}s?:\\/\\/[^@\\s/]+:[^@\\s]+@`, "u")
  },
  {
    source: "HTTP authorization credential header",
    pattern: new RegExp(
      `(?:^|\\r?\\n)\\s*(?:${composed("ex", "tra", "hea", "der")}\\s*=\\s*)?${composed("Au", "th", "orization")}\\s*:\\s*(?:${composed("ba", "sic")}|${composed("be", "ar", "er")})\\s+\\S`,
      "iu"
    )
  },
  {
    source: "private key material",
    pattern: new RegExp(
      `${composed("-----", "BE", "GIN ")}(?:RSA |OPENSSH |EC |PGP )?${composed("PR")}IVATE\\s+${composed("KE", "Y")}-----`,
      "u"
    )
  },
  {
    source: "developer signing key",
    pattern: new RegExp(composed("AC09E018", "1960A982"), "u")
  }
];

const identityPatterns = [
  {
    source: "removed attribution rumour",
    pattern: new RegExp(`${composed("Play", "er")}[\\s_-]*1\\b`, "iu")
  },
  {
    source: "removed attribution rumour",
    pattern: new RegExp(`${composed("priv", "ate")}[\\s_-]*${composed("camp", "aign")}`, "iu")
  },
  {
    source: "removed campaign identity reference",
    pattern: new RegExp(`${composed("orph", "an")}[\\s_-]*${composed("bl", "ack")}`, "iu")
  },
  {
    source: "developer identity material",
    pattern: new RegExp(composed("aki", "to"), "iu")
  },
  {
    source: "developer identity material",
    pattern: new RegExp(composed("Branie", "wski"), "iu")
  },
  {
    source: "developer identity material",
    pattern: new RegExp(composed("akki", "@"), "iu")
  },
  {
    source: "developer identity material",
    pattern: new RegExp(composed("ik", "\\.me"), "iu")
  },
  {
    source: "developer filesystem path",
    pattern: new RegExp(composed("/mnt", "/"), "u")
  }
];

const TEXT_EXTENSIONS = new Set([".mjs", ".js", ".json", ".md", ".yml", ".yaml", ".css", ".hbs", ".txt", ".html"]);
const GIT_TEXT_NAMES = new Set(["config", "HEAD", "description", "COMMIT_EDITMSG"]);

function isTextPath(filePath) {
  if (GIT_TEXT_NAMES.has(path.basename(filePath))) return true;
  return TEXT_EXTENSIONS.has(path.extname(filePath).toLowerCase());
}

export const REQUIRED_LICENCE_LINE = `Copyright © 2026  [Daniel ${composed("Branie", "wski")}](https://brani.dev/)`;
export const HOLDER_FRAGMENT = composed("// Copyright (C) 2026 Daniel ", "Brani", "ewski. See the LICENSE file for rights and obligations.");

export function prohibitedMatches(buffer, { identity = true } = {}) {
  const decoded = Buffer.isBuffer(buffer) ? buffer.toString("latin1") : String(buffer);
  const patterns = identity ? [...credentialPatterns, ...identityPatterns] : credentialPatterns;
  return patterns.filter(({ pattern }) => pattern.test(decoded)).map(({ source }) => source);
}

function textForIdentityScan(relative, buffer) {
  const text = buffer.toString("utf8");
  return text.replace(REQUIRED_LICENCE_LINE, "").replace(HOLDER_FRAGMENT, "");
}

function walk(root, current, files) {
  for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
    const fullPath = path.join(current, entry.name);
    if (entry.isDirectory()) walk(root, fullPath, files);
    else if (entry.isFile()) files.push(fullPath);
  }
}

export function scanTree(root, { includeGit = false } = {}) {
  const failures = [];
  const files = [];
  walk(root, root, files);
  for (const file of files) {
    const relative = path.relative(root, file).split(path.sep).join("/");
    if (
      relative.startsWith("dist/")
      || relative.startsWith("node_modules/")
      || relative.startsWith("release/")
      || relative.startsWith("test-results/")
      || relative.startsWith(".build/")
      || relative.startsWith(".staging/")
    ) continue;
    if (!includeGit && (relative === ".git" || relative.startsWith(".git/"))) continue;
    const gitObject = relative.startsWith(".git/objects/");
    const identity = !gitObject && isTextPath(file);
    if (!identity && gitObject) {
      const matches = prohibitedMatches(fs.readFileSync(file), { identity: false });
      if (matches.length) failures.push(`${relative}: ${[...new Set(matches)].join(", ")}`);
      continue;
    }
    if (!isTextPath(file)) continue;
    const matches = prohibitedMatches(textForIdentityScan(relative, fs.readFileSync(file)), { identity: true });
    if (matches.length) failures.push(`${relative}: ${[...new Set(matches)].join(", ")}`);
  }
  return failures;
}
