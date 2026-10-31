// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Runyth. See the LICENSE file for rights and obligations.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { scanTree } from "../tools/publication-scan.mjs";

const REQUIRED_LICENCE_LINE = "Copyright © 2026  [Daniel Braniewski](https://brani.dev/)";

test("publication scan allows the required licence notice and rejects the name elsewhere", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "hr-publication-scan-"));
  try {
    fs.writeFileSync(path.join(root, "README.md"), `${REQUIRED_LICENCE_LINE}\n`);
    assert.deepEqual(scanTree(root), []);
    fs.writeFileSync(path.join(root, "notes.md"), "Braniewski\n");
    const failures = scanTree(root);
    assert.equal(failures.length, 1);
    assert.match(failures[0], /^notes\.md: developer identity material$/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
