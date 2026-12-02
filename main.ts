// Where the GPS Finally Gives Up — make.fun entry
// The program writes one line to /output/entry.txt: the thing a GPS
// says out loud at the moment it finally stops helping.
import { mkdirSync, writeFileSync } from "node:fs";

// The chosen line: the device insists it is not the one who is lost,
// blames the person holding it, and quietly stops helping.
const ENTRY =
  "I am not lost. You are lost. I am simply no longer helping.";

mkdirSync("/output", { recursive: true });

// Enforce the bounty gate before writing: UTF-8 text, 1–200 characters,
// a single line, and not only whitespace.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error(`Entry fails the gate (${ENTRY.length} characters)`);
}

writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
