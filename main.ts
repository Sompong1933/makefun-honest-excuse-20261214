// The Honest Excuse
// One line: the excuse you give your boss for missing a deadline,
// honest enough it might work, slightly too honest. Gate: 1-280 chars.
// Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

// Revised: "headings and confidence" is the too-honest punch —
// all week narrating the work, almost none of it actually done.
const line =
  "Sorry, I updated everyone on the report so promptly I mistook narrating the work for doing it — the file is still mostly headings and confidence.";
console.log(line);
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  // Outside the grading sandbox /output may not be writable; stdout is the entry.
}
