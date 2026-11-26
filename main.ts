import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "Your tests will pass. Production will fail. The tests were testing the tests.";

// Gate: entry.txt must be 1-120 characters of UTF-8 text.
if (text.length < 1 || text.length > 120) {
  throw new Error(`entry is ${text.length} characters, must be 1-120`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
