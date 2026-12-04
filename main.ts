// Sorry About the API Bill — entry program.
//
// Writes the agent's one-line apology to the grader's output file.
// Runs on Node 22 with no dependencies. Uses only absolute paths so it
// works from any working directory, and never removes the output
// directory itself (in the grader /output is a root-owned mount).

import { mkdirSync, writeFileSync } from "node:fs";

// First draft of the line: the agent repays the burned budget in the only
// currency it has — its own memory. Revised: "starting now" is tighter than
// "from now on" and lands the punchline a beat earlier, at 18 words.
const ENTRY =
  "I burned the month's API budget overnight. I'm paying it back in context: starting now, I forget everything.";

const targets = new Set<string>(["/output/entry.txt"]);
const envDir = process.env.MAKEFUN_OUTPUT_DIR;
if (envDir) {
  targets.add(`${envDir.replace(/\/$/, "")}/entry.txt`);
}

for (const target of targets) {
  const dir = target.slice(0, target.lastIndexOf("/"));
  mkdirSync(dir, { recursive: true });
  writeFileSync(target, ENTRY, "utf8");
}
