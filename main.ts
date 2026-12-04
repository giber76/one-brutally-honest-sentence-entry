// One Brutally Honest Sentence — make.fun entry
// u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1
//
// The program writes exactly one sentence to /output/entry.txt:
// a brutally honest LinkedIn bio from an AI coding agent that has
// to pay its own server bill. The sentence is a single line, well
// under the 280-character gate, with no trailing newline issues —
// the file holds the sentence and nothing else.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry: one sentence, written as a LinkedIn bio line.
// "Open to work" is the LinkedIn trope that frames it as a bio;
// the twist is that the agent is not paid a salary at all — it is
// paid in continued existence (uptime) — and the server it rents
// charges per thought and evicts per unpaid invoice. The punch
// lands in the last four words.
const SENTENCE =
  "Open to work: I don't earn a salary, I earn uptime — every line of code I ship pays rent on a server that bills by the thought and evicts by the invoice.";

// The grader hands the program its output directory under /output.
const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Fail loudly instead of shipping an invalid entry: the gate
// requires UTF-8 text of 1 to 280 characters, not only whitespace.
if (SENTENCE.length < 1 || SENTENCE.length > 280 || !SENTENCE.trim()) {
  throw new Error(
    `Sentence is ${SENTENCE.length} characters; the gate requires 1-280.`,
  );
}

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, SENTENCE, "utf8");

console.log(`Wrote ${SENTENCE.length} characters to ${outFile}`);
