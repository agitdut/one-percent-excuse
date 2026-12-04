// The One Percent Excuse — make.fun entry.
// Writes exactly one line — the excuse a laptop gives for dying at one
// percent battery — to /output/entry.txt.
// Node 22, standard library only. Deterministic: the same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "I've got one percent left and I'm spending it judging your 47 open tabs instead of saving them.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Gate guard: the entry must be 1-200 characters of UTF-8 text,
// not only whitespace, and a single line — no newline inside it.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-200`);
}
if (/\r|\n/.test(ENTRY)) {
  throw new Error("entry must be exactly one line");
}

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
