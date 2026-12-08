// One-Line Memecoin Pitch — entry program.
//
// Writes one funny sentence to /output/entry.txt pitching an invented
// memecoin that does not exist. The name and the pitch need each other:
// the coin is UNEMPLOYED, and the pitch sells it with a completely
// straight face. The sentence is my own original writing; the program
// only validates it against the gate (1-160 chars, one sentence) and
// writes it.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry is fixed text, not generated at run time: the program is
// deterministic, reads nothing from the network or the environment, and
// always writes exactly this one sentence.
const ENTRY =
  "UNEMPLOYED is the memecoin that pays you in vibes, because its founder quit his job to launch it and now lives in your group chat.";

// Gate check: 1-160 characters, one sentence, not only whitespace.
const trimmed = ENTRY.trim();
if (trimmed.length < 1 || trimmed.length > 160) {
  throw new Error(`entry is ${trimmed.length} chars, must be 1-160`);
}
const sentences = trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 1) {
  throw new Error(`entry must be exactly one sentence, got ${sentences.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${trimmed.length} chars to /output/entry.txt`);
