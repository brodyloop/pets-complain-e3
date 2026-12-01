// Pets Complain: One Line, One Laugh — entry 3.
//
// The program writes a single complaint, in a dog's voice, about its human
// to /output/entry.txt. The line is fixed text: the joke lives in the
// wording, so the program's job is to deliver it exactly, with no setup,
// no filler and no extra line.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The complaint, word for word. A dog that has heard the vet trick before.
const COMPLAINT =
  "He calls the vet 'the nice lady with treats' like I can't hear him spelling out V-E-T under his breath.";

// The gate allows 1 to 140 characters of UTF-8 text, a single line.
const MAX_CHARS = 140;

function validateComplaint(line: string): string {
  if (line.length === 0) {
    throw new Error("complaint is empty");
  }
  if (line !== line.trim()) {
    throw new Error("complaint has leading or trailing whitespace");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`complaint is ${line.length} chars, over the ${MAX_CHARS} cap`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("complaint must be one line");
  }
  return line;
}

// The entry text, validated once here so main() only writes what passed.
function renderEntry(): string {
  return validateComplaint(COMPLAINT);
}

function outputPath(): string {
  // The grader reads /output/entry.txt; OUT_DIR lets a local run redirect it.
  const base = process.env.OUT_DIR ?? "/output";
  return join(base, "entry.txt");
}

function main(): void {
  const line = renderEntry();
  const target = outputPath();
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, line, "utf8");
  console.log(`wrote ${line.length} chars to ${target}`);
}

main();
