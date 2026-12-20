// Bedtime logic that cannot lose: closed practice needs open practice.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const line =
  "I'm not sleepy. My eyes are just practicing closed. " +
  "One more story so they can practice open.";

// Gate guard: truly one line, at most 120 characters, no padding.
// The spoken line is checked before writing and read back afterwards,
// so what the judge hears is exactly the line above, nothing extra.
import { readFileSync } from "node:fs";

if (line.trim().length === 0) throw new Error("entry line is blank");
if (line.length > 120) throw new Error(`entry is ${line.length} chars, gate is 120`);
if (/[\r\n]/.test(line)) throw new Error("entry must stay on one line");
if (line !== line.trim()) throw new Error("entry has stray outer whitespace");
if (/\s{2,}/.test(line)) throw new Error("entry has padded spacing");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.ENTRY_OUT || ".";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
try { chmodSync(outPath, 0o644); } catch {}

const back = readFileSync(outPath, "utf8");
if (back !== line + "\n") throw new Error("read-back does not match the entry line");
console.log(`wrote ${outPath} (${line.length} chars, read-back verified)`);
