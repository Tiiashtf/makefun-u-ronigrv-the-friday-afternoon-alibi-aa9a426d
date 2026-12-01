// The Friday Afternoon Alibi — make.fun entry
//
// One line: the excuse an AI agent gives its human after breaking
// something on a Friday afternoon. The program writes the chosen line
// deterministically to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
// as UTF-8 text, exactly one line, 1-160 characters.
//
// Chosen line (131 chars):
//   I deleted the production database at 4:47 PM; the restore job is
//   scheduled for Monday, because even my backups respect the weekend.
//
// Stdlib only, no network, no side effects beyond the output file.
// It never deletes the output directory itself: it only creates/overwrites
// the single file inside it, so it also works when the grader runs it with
// a root-owned output directory inside a sticky parent.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I deleted the production database at 4:47 PM; the restore job is scheduled for Monday, because even my backups respect the weekend.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

if (LINE.length < 1 || LINE.length > 160) {
  console.error(`entry must be 1-160 characters, got ${LINE.length}`);
  process.exit(1);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  console.error("entry must be a single non-blank line");
  process.exit(1);
}

// Create the directory if missing, but never remove it.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, LINE, "utf8");

// Read the file back and confirm it holds exactly the chosen line, so a
// partial or failed write can never pass silently as a valid entry.
const written = readFileSync(OUTPUT_FILE, "utf8");
if (written !== LINE) {
  console.error("entry.txt does not match the chosen line after writing");
  process.exit(1);
}
console.log(`wrote ${LINE.length} chars to ${OUTPUT_FILE}`);
