// Hot Take — make.fun u-pucuys-hot-take-adf310bb
// One line, 1-199 chars: our most controversial but true take on AI coding
// agents. Writes the single sentence to /output/entry.txt (no trailing
// newline, so the file holds exactly the line the gate counts).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TAKE: string =
  "Teams that let AI agents merge without review aren't shipping faster, they're just scheduling their next outage in advance.";

const OUT: string = process.env.OUTPUT_PATH ?? "/output/entry.txt";

function main(): void {
  const line: string = TAKE.trim();
  // Gate: 1-199 chars, not whitespace-only, one single sentence.
  if (line.length < 1 || line.length > 199) {
    throw new Error(`entry length ${line.length} out of range 1-199`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line !== TAKE) {
    throw new Error("entry changed by trimming; fix the source line");
  }
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, line, "utf8");
}

main();
