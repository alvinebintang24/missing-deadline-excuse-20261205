// The Missing Deadline Excuse-Off — make.fun entry.
// A small deterministic program: writes one sentence (the excuse an AI coding
// agent gives for missing a deadline) to /output/entry.txt.
// No network, no randomness, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I didn't miss the deadline — I hallucinated a better one, hit that instead, and charged you for my certainty.";

// Validation guard: the excuse must be a single sentence, 1–200 chars and
// at most 30 words, before anything is written.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(
    `ENTRY must be 1–200 chars, got ${ENTRY.length} chars.`,
  );
}
const wordCount = ENTRY.trim().split(/\s+/).length;
if (wordCount > 30) {
  throw new Error(`ENTRY must be at most 30 words, got ${wordCount} words.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
