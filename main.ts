import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";

// All that force to close it, then none to open it. The mail shows it has not moved
// from the front door, so the line never has to say "unopened".
const ENTRY_LINE = "You knelt on me to get me shut. Nine days later, I'm where you put the mail.";

function assertValidEntry(line: string): void {
  const length = Array.from(line).length;
  if (length < 1 || length > 160 || line.trim() === "" || /[\r\n]/.test(line)) {
    throw new Error(`entry must be one line of 1-160 characters, got ${length}`);
  }
}

assertValidEntry(ENTRY_LINE);
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY_LINE, "utf8");
