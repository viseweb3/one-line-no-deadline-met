// One Line, No Deadline Met — make.fun bounty u-markk-st-one-line-no-deadline-met-6adc00ce
// Writes a single-line joke excusing a missed deadline to /output/entry.txt.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters, not only whitespace.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// The entry: one sentence, a real excuse for a missed deadline, with a turn
// and a punch at the end. Gym-membership angle: committed fully, showed up
// once, then ignored it completely — exactly how the deadline got missed.
const LINE =
  "I treated the deadline like a gym membership \u2014 paid in full, showed up once, and pretended it didn't exist.";

// Self-check the gate before writing: 1-200 characters, one line, not blank.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`Entry fails the gate: ${chars} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(outPath, 0o644); // outputs must be readable by every user (see skill.md known issue)
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
