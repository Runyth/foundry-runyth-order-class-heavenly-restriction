import fs from "node:fs";

import { ROOT, fail, listFiles, relative } from "./common.mjs";

const extensions = new Set([".css", ".hbs", ".json", ".md", ".mjs", ".txt", ".yml", ".yaml"]);
const ignored = new Set(["initial-test-failure.txt"]);
const files = listFiles(".", (file) => {
  if (file.includes("/.git/") || file.includes("/dist/") || file.includes("/release/") || file.includes("/test-results/")) return false;
  return extensions.has(file.slice(file.lastIndexOf("."))) && !ignored.has(relative(file));
});
const errors = [];

for (const file of files) {
  const name = relative(file);
  const text = fs.readFileSync(file, "utf8");
  if (text.includes("\r")) errors.push(`${name}: CRLF line endings are not allowed.`);
  if (!text.endsWith("\n")) errors.push(`${name}: missing final newline.`);
  text.split("\n").forEach((line, index) => {
    if (/\s+$/.test(line)) errors.push(`${name}:${index + 1}: trailing whitespace.`);
    if (line.includes("\t")) errors.push(`${name}:${index + 1}: tabs are not allowed.`);
  });
  if (name.endsWith(".json")) {
    try {
      const parsed = JSON.parse(text);
      const canonical = `${JSON.stringify(parsed, null, 2)}\n`;
      if (text !== canonical) errors.push(`${name}: JSON is not canonical two-space formatting.`);
    } catch (error) {
      errors.push(`${name}: invalid JSON: ${error.message}`);
    }
  }
}

fail(errors, "Formatting gate failed:");
if (!errors.length) console.log(`Formatting gate passed for ${files.length} files under ${ROOT}.`);
