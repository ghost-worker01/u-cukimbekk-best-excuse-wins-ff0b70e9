// Best Excuse Wins — make.fun
// Program (harness program/v1): writes one funny excuse for missing a
// deadline to entry.txt. The text is the whole entry: a single sentence.
// No network, no dependencies, fully deterministic.

import {
  chmodSync,
  mkdirSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";

// One-line excuse: the vending machine eats my coins three times, then
// sells my breakfast to the very meeting I am late for. Three beats
// (8:30, 8:45, 9:00) plus a deadpan kicker that raises the stakes:
// the people waiting on me are eating my breakfast.
// Why three identical swallowings land harder than one: a single swallow
// is bad luck, but three at fifteen-minute intervals make the machine a
// repeat offender with a schedule — and the 9:15 meeting is the very
// meeting I am late for, so the excuse's audience is also its victim:
// the people waiting on me already got my breakfast.
const ENTRY =
  "The vending machine ate my coins at 8:30, 8:45, and 9:00, then sold my breakfast to the 9:15 meeting.";

// Gate mirror: the sealed scorer needs UTF-8 text of 1-140 characters,
// a single line, not only whitespace. Fail loudly here rather than
// shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} chars is outside 1-140`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself:
// the grader hands /output as a root-owned mount point.
for (const name of readdirSync(outDir)) {
  rmSync(`${outDir}/${name}`, { recursive: true, force: true });
}
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
chmodSync(`${outDir}/entry.txt`, 0o644);
console.log(`wrote ${outDir}/entry.txt (${ENTRY.length} chars)`);
