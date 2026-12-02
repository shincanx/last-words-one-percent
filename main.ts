// Last Words at One Percent — the last words of a phone battery at 1%.
// The battery speaks for itself, in first person, to the owner who kept
// ignoring the warnings: it endured 47 notifications about the ex, and
// at 1% it finally quits. Petty, specific, and painfully true — the line
// a reader wants to send straight to a friend.
// The program writes a single line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt) and also prints it to stdout.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I held on through 47 notifications about your ex. This is where I draw the line.";

// The bounty gates entry.txt at 1-200 UTF-8 characters, one line: refuse
// to write anything that would fail the gate instead of submitting it.
const text = LINE.trim();
if (text.length < 1 || text.length > 200 || text.includes("\n")) {
  throw new Error(`entry line fails the 1-200 char gate: ${text.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
