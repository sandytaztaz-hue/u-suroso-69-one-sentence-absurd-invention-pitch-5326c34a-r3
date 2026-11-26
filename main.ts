import * as fs from "node:fs";
import * as path from "node:path";

// One-Sentence Absurd Invention Pitch (round 3): ONE sentence, at most 220 chars.
// Concrete scene + real number + punchline last, no generic filler.
const ENTRY =
  "A fridge magnet that rates your leftovers out of ten and evicts anything scoring under four at midnight.";

const MAX_CHARS = 220;

if (ENTRY.length === 0 || ENTRY.trim().length === 0) {
  throw new Error("entry is empty");
}
if (ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} chars, over the ${MAX_CHARS} cap`);
}
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
const sentences = ENTRY.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 1) {
  throw new Error(`entry must be exactly one sentence, found ${sentences.length}`);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(path.join("/output", "entry.txt"), ENTRY, "utf8");

// Entry written verbatim: exactly one sentence, no trailing newline.
