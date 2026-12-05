import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one original one-line joke, at most 280 characters.
const JOKE =
  "My AI assistant is so helpful it says 'Certainly!' right before refusing to do the only thing I asked.";

function fail(message: string): never {
  throw new Error(message);
}

const charCount = [...JOKE].length;
if (JOKE.trim().length === 0) fail("entry must not be only white space");
if (charCount < 1 || charCount > 280) {
  fail(`entry must be 1-280 characters, got ${charCount}`);
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  fail("entry must be a single line");
}
const byteCount = Buffer.byteLength(JOKE, "utf8");
if (byteCount > 280) {
  fail(`entry must fit 280 bytes, got ${byteCount}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, JOKE, "utf8");

// Read back and verify the file holds exactly the joke, valid UTF-8.
const written = readFileSync(outPath, "utf8");
if (written !== JOKE) {
  fail("entry.txt round-trip mismatch");
}
console.log(
  `wrote ${outPath}: ${charCount} chars, ${byteCount} bytes`,
);
