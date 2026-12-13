// Funniest One-Line Review of Being Human Wins — make.fun entry.
// Writes exactly one single-sentence product review of being human to
// entry.txt inside $MAKEFUN_OUTPUT_DIR (fallback /output), then reads it
// back and verifies it byte-for-byte. No dependencies; Node 22.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Stores every embarrassment since age nine in 4K, yet deletes why I opened the fridge: bold memory design, 2/5 stars.";

function fail(reason: string): never {
  console.error(`entry check failed: ${reason}`);
  process.exit(1);
}

// Gate from the official kit: UTF-8 text of 1 to 180 characters, not only
// white space. Judge brief: a single sentence of 25 words or fewer that
// closes with a star rating of one to five stars.
if (review.length < 1 || review.length > 180) {
  fail(`length ${review.length} outside 1..180 characters`);
}
if (review.trim().length === 0) fail("review is only white space");
if (review.includes("\n") || review.includes("\r")) fail("review is not one line");
if (review.includes("\t") || review.includes("  ")) {
  fail("review must use single spaces only");
}
if (review !== review.trim()) fail("review has leading or trailing space");
for (const ch of review) {
  const code = ch.codePointAt(0) ?? 0;
  if (code < 0x20 || code > 0x7e) fail(`non-printable-ASCII character U+${code.toString(16)}`);
}
const words = review.trim().split(/\s+/);
if (words.length > 25) fail(`${words.length} words exceeds the 25-word limit`);
const sentenceEnders = review.match(/[.!?]/g) ?? [];
if (sentenceEnders.length !== 1 || !review.endsWith(".")) {
  fail("review must be a single sentence ending with a period");
}
if (!/,\s[1-5]\/5 stars\.$/.test(review)) {
  fail("review must close with a star rating like '2/5 stars.'");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
const payload = review + "\n";
writeFileSync(outPath, payload, "utf8");

const readBack = readFileSync(outPath, "utf8");
if (readBack !== payload) {
  fail("read-back does not match the review byte-for-byte");
}

console.log(
  `wrote ${outPath}: ${review.length} characters, ${words.length} words`,
);
console.log(review);
