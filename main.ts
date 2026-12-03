// Your Alarm Clock Has Something to Say — entry program.
//
// Writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only; offline; deterministic.
// The line is the whole entry: the alarm clock, at 5 AM, answering the
// glare of the person who set it — smug, a little hurt, and keeping score.
//
// Judge brief, in short: speak as the clock to its owner at 5 AM, one
// personality, the hour earned, a turn inside one line, crisp and speakable.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text itself. Do not edit without re-checking the gate:
// 1..200 characters, a single line, not only whitespace.
const TEXT =
  "5 AM. You set me for this. You. So don't glare at me like I'm the villain — I'm just the only one in this room who kept my promise.";

const LIMIT = 200;

function validate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > LIMIT) {
    throw new Error(`entry.txt must be 1..${LIMIT} characters, got ${points}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  return points;
}

function main(): void {
  const points = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
  console.log(`wrote entry.txt (${points} characters)`);
}

main();
