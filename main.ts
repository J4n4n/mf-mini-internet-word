// One word for the whole internet. No pressure.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 30;

function main(): void {
  const inputDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const from = join(inputDir, "entry.txt");
  const to = join(outputDir, "entry.txt");

  mkdirSync(outputDir, { recursive: true });
  copyFileSync(from, to);

  // Drop the editor's trailing newline — it is not part of the word itself.
  const raw = readFileSync(to, "utf8");
  const hasNewline = raw.at(-1) === "\n";
  const word = hasNewline ? raw.substring(0, raw.length - 1) : raw;

  if (word.length > LIMIT) {
    console.error(`Error: entry is ${word.length} characters, over the ${LIMIT} character limit.`);
    process.exit(1);
  }
  if (!word) {
    console.error("Error: entry.txt is empty.");
    process.exit(1);
  }

  console.log(`Character count: ${word.length}`);
  console.log(word);
}

main();
