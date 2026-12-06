// The Excuse You Blurt Out After Wiping Production
// Writes a single 96-character excuse line to /output/entry.txt.
// Gate: UTF-8 text, 1-140 characters, not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "The replica is fine. The replica is great. The replica is now the only copy of prod that exists.";

const MAX_CHARS = 140;

if ([...LINE].length < 1 || [...LINE].length > MAX_CHARS) {
  throw new Error(
    `entry length ${[...LINE].length} chars is outside the 1-${MAX_CHARS} gate`,
  );
}
if (!LINE.trim()) {
  throw new Error("entry is only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and confirm the file holds exactly the intended line.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from the entry line");
}
