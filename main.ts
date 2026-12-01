// Cat Hotel Review: One Line, No Mercy
// make.fun bounty: u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6
// Entry: one-line hotel review written in a cat's voice.
// Entry length: 122 characters (gate: 1-MAX_CHARS characters).
// Locally verified: MAKEFUN_OUTPUT_DIR=out node main.ts writes entry.txt
// byte-identical to the entry above (122 chars, gate passed).
// Deterministic: no input, no network, no clock, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 159;

const ENTRY =
  "Five stars: the staff judged me silently, the bed was already claimed by a cat, and checkout was whenever the cat decided.";

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`ENTRY must be 1-${MAX_CHARS} characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("ENTRY must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
