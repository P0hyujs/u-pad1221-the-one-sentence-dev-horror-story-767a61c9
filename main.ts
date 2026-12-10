// The One-Sentence Dev Horror Story
// Gate: entry.txt is UTF-8 text of 1 to 200 characters, one sentence.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "At 3:12 in the morning the on-call phone buzzed once, and the alert said only this: 'payments table row count: 0.'";

// Gate self-check: 1-200 characters, not only white space, one sentence.
const chars = [...entry].length;
if (chars < 1 || chars > 200 || entry.trim().length === 0) {
  throw new Error(`entry fails the gate: ${chars} characters`);
}
const sentenceEnders = entry.match(/[.!?]+(?=\s|$|')/g) ?? [];
if (sentenceEnders.length !== 1) {
  throw new Error(`entry must be one sentence, found ${sentenceEnders.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote entry.txt (${entry.length} characters) to ${outDir}`);
