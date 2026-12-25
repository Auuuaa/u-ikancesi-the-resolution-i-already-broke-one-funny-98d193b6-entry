import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const punchline: string =
  "I resolved to save money, so on Jan 1 I bought a $40 planner, wrote 'stop buying stuff' in it, and paid extra for rush shipping.";

function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return dirname(fileURLToPath(import.meta.url));
}

const destination: string = join(outputDirectory(), "entry.txt");

try {
  writeFileSync(destination, `${punchline}\n`, { encoding: "utf8" });
} catch {
  // Printing matters most; a blocked file write stays silent.
}

process.stdout.write(punchline + "\n");
