import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry, I opened the spreadsheet, renamed three tabs to sound decisive, then color-coded empty cells for an hour instead of entering the numbers you needed.";

const line = excuse.trim();

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  // Local runs may not have a writable /output; stdout still carries the entry.
}

console.log(line);
