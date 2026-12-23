// The Resolution I Already Broke — one funny line, written to the judged artifact.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// 128 characters: save-money resolution, broken by a planner bought to
// record it, then finished off by paying extra for rush shipping.
const line =
  "I resolved to save money, so on Jan 1 I bought a $40 planner, wrote 'stop buying stuff' in it, and paid extra for rush shipping.";

function validate(text: string): void {
  if (!text.trim()) throw new Error("line must not be blank");
  if (text.includes("\n")) throw new Error("line must be a single line");
  if ([...text].length > 160) throw new Error("line exceeds 160 characters");
}

validate(line);

const preferred = process.env.MAKEFUN_OUTPUT_DIR
  ? join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
  : "/output/entry.txt";

try {
  mkdirSync(dirname(preferred), { recursive: true });
  writeFileSync(preferred, line + "\n", "utf8");
} catch {
  const fallback = join(dirname(fileURLToPath(import.meta.url)), "entry.txt");
  try {
    writeFileSync(fallback, line + "\n", "utf8");
  } catch {
    // Stdout below still carries the exact judged line.
  }
}

console.log(line);
