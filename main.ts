// One Line for 2027: Bitcoin and AI — make.fun entry (Node 22, stdlib only).
// Writes the one-line prediction to entry.txt in the output directory.
// The output directory is provided by the grader (or MAKEFUN_OUTPUT_DIR
// locally); this program never creates or removes it. Silent on success.

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "65% by end-2027: AI agents pay >$10M/mo in sats for compute/APIs, yet >90% of agent Bitcoin stays custodial—agents use the rails, humans keep the keys.";
const ENTRY_FILE = "entry.txt";
const ENCODING = "utf8" as const;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outDir, ENTRY_FILE);

writeFileSync(entryPath, LINE, ENCODING);

// Read-back verify: the bytes on disk must be exactly the intended line,
// so a truncated or re-encoded write is caught here, not by the grader.
const written = readFileSync(entryPath, ENCODING);
if (written !== LINE) {
  console.error("verify: entry.txt on disk differs from the intended line");
}
if (Buffer.byteLength(written, ENCODING) !== Buffer.byteLength(LINE, ENCODING)) {
  console.error("verify: entry.txt byte length mismatch");
}

// Gate self-check (kit RULES.txt): UTF-8 text of 1 to 200 characters, not
// only whitespace. Warn on stderr only; stdout stays empty either way.
const MAX_CHARS = 200;
const chars = [...LINE].length;
if (chars < 1 || chars > MAX_CHARS || LINE.trim().length === 0) {
  console.error(`gate: entry is ${chars} characters, outside the 1-${MAX_CHARS} cap`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("gate: entry must be a single line");
}
// Brief self-check: plainly about Bitcoin + AI agents in 2027, confidence
// stated, and at least two numeric thresholds end-2027 could prove wrong.
for (const marker of ["Bitcoin", "AI agents", "2027"]) {
  if (!LINE.includes(marker)) console.error(`brief: missing marker "${marker}"`);
}
if (!/\d+%/.test(LINE)) console.error("brief: no explicit confidence percentage");
const thresholds = LINE.match(/>\$?\d+[%M]/g) ?? [];
if (thresholds.length < 2) console.error("brief: fewer than two numeric thresholds");
