// One Line, 2027: The Bold Bitcoin and AI Call
// Writes a single bold, checkable prediction about Bitcoin and AI in 2027
// (at most 180 characters) to /output/entry.txt.
//
// The line: Bitcoin passes $150,000 in 2027 as AI agents become its biggest
// daily buyers, outbidding every human fund.
// Grounded 6 Dec 2026: Bitcoin traded around $43-44k after crashing from
// ~$60k in a week, so $150,000 in 2027 is a bold ~3.4x rebound call with a
// price threshold anyone can check in 2027 — and the driver is fresh: AI
// agents buying, not just "AI will be big".

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Bitcoin passes $150,000 in 2027 as AI agents become its biggest daily buyers, outbidding every human fund.";

// The sealed scorer gates on 1-180 chars: fail loudly rather than write a
// bad file if the line is ever edited past the limit.
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  console.error(`entry line is ${LINE.length} chars, must be 1-180`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
