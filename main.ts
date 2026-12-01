// Scorpio horoscope, programmer edition: one line, one warning.
// Emits the forecast line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOROSCOPE =
  "Scorpio: the stars warn of a 2 a.m. page from a service you did not know existed, owned by a team that no longer does — answer it, and it becomes yours.";

const MIN_CHARS = 1;
const MAX_CHARS = 159;

// The sealed scorer only accepts text inside the 1-159 char window.
// Refuse loudly instead of shipping an entry it would score zero.
function checkGate(text: string): void {
  const n = text.length;
  if (n < MIN_CHARS || n > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry fails the ${MIN_CHARS}-${MAX_CHARS} char gate: ${n} chars`);
  }
}

function resolveOutDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  checkGate(HOROSCOPE);
  const dir = resolveOutDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), HOROSCOPE, "utf8");
}

main();
