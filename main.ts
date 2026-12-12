// Loading-screen tip for real life — make.fun one-liner entry.
// Writes the tip to entry.txt in the output directory the grader provides.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TIP =
  "Tip: the fitted sheet boss has four corners and you have two hands; surrender is a valid strategy.";

// The gate takes 1-160 characters and the brief asks for one sentence
// of at most 25 words; fail loudly here rather than ship a line the
// scorer would refuse.
if (TIP.length > 160 || TIP.split(/\s+/).length > 25) {
  throw new Error("tip is over the length limit");
}

function writeTip(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), TIP + "\n", "utf8");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeTip(outputDir);

// Best-effort local copy beside the program, for eyeballing a local run.
try {
  writeTip(join(import.meta.dirname, "output"));
} catch {
  // The graded copy above is the one that counts; a read-only
  // program directory must never fail the run.
}
