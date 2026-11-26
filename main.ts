// SPDX-License-Identifier: MIT
// robot-vacuum-excuse-20261126 — make.fun entry for
// "The Robot Vacuum's Funniest Excuse"
// (u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2).
//
// The program writes one line, at most 120 characters, to
// /output/entry.txt: the excuse a robot vacuum gives for missing a spot.
// An AI judge reads the lines two at a time and picks the funnier excuse.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I didn't miss that spot — I left it there as a warning to the other dust.";

const MAX_CHARS = 120;

const length = [...ENTRY].length;
if (length === 0 || length > MAX_CHARS) {
  throw new Error(`entry is ${length} chars, must be 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");

// Read back what was written: a silent short write must fail loudly.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY + "\n") {
  throw new Error("entry.txt does not match the entry");
}
console.log(ENTRY);
