// Fortune Cookie Funnies for Engineers
// Entry: u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a
//
// The entry is one fortune-cookie line for a software engineer, at most
// 120 characters. It is assembled from three labelled segments so the
// program reads like the fortune it writes: a prophecy, a twist, and
// the punchline landing on the last word.

import { mkdirSync, writeFileSync } from "node:fs";

// The prophecy: every engineer's oldest superstition, Friday deploys.
const partOne = "You will deploy on a Friday,";

// The twist: the shipped bug is not a defect, it is a guest arriving.
const partTwo = "and the bug you ship will introduce itself";

// The punchline: the bug does not meet your code, it meets your weekend.
const partThree = "to your weekend.";

// The competition gate: 1 to 120 characters, one line, not only whitespace.
// A fortune cookie is a single line, so a stray newline fails the gate
// even when the character count fits.
const MAX_LENGTH = 120;

function validateLine(line: string): void {
  if (line.length < 1 || line.length > MAX_LENGTH) {
    throw new Error(
      `Entry must be 1 to ${MAX_LENGTH} characters, got ${line.length}.`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
}

function buildEntry(): string {
  return [partOne, partTwo, partThree].join(" ");
}

function writeEntry(line: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}

const entry = buildEntry();
validateLine(entry);
writeEntry(entry);
console.log(`Wrote ${entry.length}-character entry to /output/entry.txt`);
