// SPDX-License-Identifier: MIT
// Entry for make.fun — "The Robot Vacuum's Funniest Excuse"
// (competition u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2)
//
// A robot vacuum explains the one spot it skipped. The judge reads two
// excuses side by side and keeps the funnier one, so the line has to land
// on its own: no setup, no second sentence, 73 characters.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";
const LIMIT = 120;

// The excuse, built from its two beats: the denial, then the twist.
const beats = [
  "I didn't miss that spot",
  "I left it there as a warning to the other dust.",
];
const excuse = beats.join(" — ");

function fail(message: string): never {
  throw new Error(`entry invalid: ${message}`);
}

// A single line, within the 120-character limit, ending in a full stop.
// Counted by code point, not UTF-16 unit, so the em dash counts as one.
const charCount = [...excuse].length;
if (!/^[^\n\r]+$/.test(excuse)) fail("must be exactly one line");
if (charCount > LIMIT) fail(`too long (${charCount} chars)`);
if (!excuse.endsWith(".")) fail("must end with a full stop");

if (!existsSync("/output")) mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, excuse + "\n", "utf8");

// Read back what was written: a silent short write must fail loudly.
// 73 chars + trailing newline = 76 bytes (the em dash is 3 bytes in UTF-8).
const saved = readFileSync(OUTPUT_PATH, "utf8");
if (saved !== excuse + "\n") fail("entry.txt does not match the excuse");
if (Buffer.byteLength(saved, "utf8") !== 76) fail("entry.txt must be 76 bytes");

console.log(excuse);
