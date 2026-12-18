// One line, boss-safe, with Past Me as the villain.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late — I put my keys somewhere safe last night, and apparently Past Me runs a witness protection program with no forwarding address.";

const MAX_CHARS = 160;

function validate(text: string): void {
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text.length === 0 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (/ {2,}/.test(text) || text.includes("\t")) {
    throw new Error("entry must use single spaces only, with no tabs");
  }
  if (!/^Sorry I'm late\b/.test(text)) {
    throw new Error("entry must open as a direct apology for being late");
  }
  if (!/[.!?]$/.test(text)) {
    throw new Error("entry must end with punctuation");
  }
}

validate(line);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, line, "utf8");
chmodSync(outputPath, 0o644);
console.log(line);
