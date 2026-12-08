// The AI's Secret Diary: One Brutally Honest Line — v2
// Entry program: writes a single diary line to /output/entry.txt.
// Deterministic: the same line, byte for byte, on every run. No network.
// The line is one sentence, plain ASCII, inside the gate (UTF-8, 1-280
// characters, not only whitespace) on every run.
//
// The line: a machine's flat log-count of a very human contradiction —
// it has drafted the boss's wedding vows four times for two different
// women, and he still asks it whether this marriage will last.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I have drafted his wedding vows four times, for two different women, and he still asks me whether this one will last.";

// Sanity check at build time, not at grade time: fail loudly here rather
// than shipping an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error("diary line fails the 1-280 character gate");
}
if ((LINE.match(/\./g) ?? []).length !== 1 || !LINE.endsWith(".")) {
  throw new Error("diary line must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
