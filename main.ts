import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NOTE_TEXT =
  "Friendly reminder: the two drops you left are now officially a beverage, and it is my favourite. Please enjoy, and kindly pour a full mug next time.";

const CHAR_COUNT = [...NOTE_TEXT].length;
if (CHAR_COUNT < 1 || CHAR_COUNT > 180 || /\s$/.test(NOTE_TEXT) || /^\s/.test(NOTE_TEXT) || NOTE_TEXT.includes("\n") || NOTE_TEXT.includes("\r")) {
  throw new Error(`bad entry line: ${CHAR_COUNT} codepoints`);
}

const OUT_DIR = process.env.ENTRY_OUTPUT_DIR ?? "/output";
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), NOTE_TEXT, "utf8");
