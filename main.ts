import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opener = "Sorry I missed the 9 a.m. call — my phone updated overnight";

function validate(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length < 1 || trimmed.length > 120) {
    throw new Error(`entry must be 1-120 characters, got ${trimmed.length}`);
  }
  if (trimmed.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return trimmed;
}

const punch = " and treated my alarm as a suggestion, not a commitment.";

const line = validate(opener + punch);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
