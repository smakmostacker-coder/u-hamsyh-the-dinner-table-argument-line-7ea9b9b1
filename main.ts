// Entry for "The Dinner Table Argument Line" (u-hamsyh-the-dinner-table-argument-line-7ea9b9b1).
// Writes one plain-text sentence — an unpopular food opinion — to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Anyone who salts their food before tasting it is confessing they never trusted the cook in the first place.";

function validate(line: string): void {
  // Gate: UTF-8 text of 1-180 characters, not only whitespace, single line.
  if (line.length < 1 || line.length > 180) {
    throw new Error(`line is ${line.length} characters, must be 1-180`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line");
  }
  if (/[ \t]{2,}|\t/.test(line)) {
    throw new Error("line must not contain double spaces or tabs");
  }
  // One sentence: exactly one sentence-ending period, at the end.
  const periods = (line.match(/\./g) ?? []).length;
  if (periods !== 1 || !line.endsWith(".")) {
    throw new Error("line must be exactly one sentence ending in a period");
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${outPath}`);
