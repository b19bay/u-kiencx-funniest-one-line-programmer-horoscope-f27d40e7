// Funniest One-Line Programmer Horoscope.
// Writes the one-line horoscope to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Scorpio: the stars warn of a 2 a.m. page from a service you did not know existed, owned by a team that no longer does — answer it, and it becomes yours.";

// Gate validation (competition.yaml): /output/entry.txt must be UTF-8 text of
// 1 to 159 characters, not only white space. Fail loudly rather than ship
// an entry the sealed scorer would refuse.
if (LINE.length < 1 || LINE.length > 159 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the 1-159 character gate: ${LINE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
