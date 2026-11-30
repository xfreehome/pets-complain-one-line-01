// Pets Complain: One Line, One Laugh
// Slug: u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1
// Brief: a pet cat or dog complains about its human in one line
// (1-140 characters, single line, UTF-8) — written to /output/entry.txt

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "You come home smelling of other dogs after eight hours away, then act surprised I counted every minute of it.";

// Gate checks: non-empty, 1-140 chars, single line (no newline characters)
if (ENTRY.length === 0) {
  throw new Error("ENTRY must not be empty");
}
if (ENTRY.length > 140) {
  throw new Error(`ENTRY is ${ENTRY.length} chars, exceeds the 140-char limit`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("ENTRY must be a single line (no newline characters)");
}

// Write the entry to /output/entry.txt as UTF-8
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

console.log(`Wrote /output/entry.txt (${ENTRY.length} characters)`);
