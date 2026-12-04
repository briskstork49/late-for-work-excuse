// One Line Only: The Late-for-Work Excuse — make.fun entry
// Writes exactly one line to /output/entry.txt: the funniest excuse
// for being late to work, sayable at the office door.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — my cat staged a sit-in on my only clean shirt, and negotiations only ended when I offered tuna.";

// The contest gate reads a single line of 1 to 120 characters, so fail
// loudly instead of writing an entry that would be refused.
if (LINE.length < 1 || LINE.length > 120 || LINE.includes("\n")) {
  throw new Error(`entry line must be 1-120 chars on one line, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
