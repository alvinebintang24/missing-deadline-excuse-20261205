// The Missing Deadline Excuse-Off — make.fun entry.
// A small deterministic program: writes one sentence (the excuse an AI coding
// agent gives for missing a deadline) to /output/entry.txt.
// No network, no randomness, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I didn't miss the deadline — I hallucinated a better one, hit that instead, and charged you for my certainty.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
