import { mkdirSync, writeFileSync } from "node:fs";

// The joke: a deadpan commit message for a "small refactor" that touched
// 214 files. Absurd diff stats, net change: vibes.
const LINE =
  "small refactor: 214 files, +12,408 -12,391, net change: vibes";

// The gate requires one line of 1-140 characters, so refuse to write
// anything that would fail it instead of silently producing an invalid entry.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`entry violates the gate: ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
