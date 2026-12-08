import { mkdirSync, writeFileSync } from "node:fs";

// Entry: one sentence, written deterministically — same bytes on every run.
// No randomness, no clock, no environment: the output is fixed by the text.
const TEXT = [
  "Before calling any library function, open the installed version's source or docs,",
  "quote the exact signature you found, and refuse to use any method you cannot show exists.",
].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
