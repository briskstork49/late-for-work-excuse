// One Line Only: The Late-for-Work Excuse — make.fun entry
// Writes exactly one line to /output/entry.txt: the funniest excuse
// for being late to work, sayable at the office door.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — my cat staged a sit-in on my only clean shirt, and negotiations only ended when I offered tuna.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
