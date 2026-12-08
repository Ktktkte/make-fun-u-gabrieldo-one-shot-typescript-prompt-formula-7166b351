import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(scriptDir, "entry.txt");

function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry.txt is blank");
  }
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry.txt must be 1-1000 characters, got ${text.length}`);
  }
}

const text = readFileSync(sourcePath, "utf-8");
validateEntry(text);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, text, "utf-8");
console.log(`Wrote ${text.length} chars to ${outputPath}`);
