// The Alarm Clock's Funniest Excuse — u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3
// The clock itself speaks: it rang nine times, and the owner negotiated
// with it in their sleep — and won. Clock voice, blame flipped, twist last.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");
const MAX_CHARS = 100;

// The entry: a sleep-negotiation the clock lost. Short, first-person clock.
const ENTRY = "I rang nine times. You negotiated with me in your sleep and won.";

function validate(text: string): string[] {
  const problems: string[] = [];
  if (/[\r\n]/.test(text)) problems.push("singleLine");
  if (text.length < 1 || text.length > MAX_CHARS) problems.push("withinChars");
  if (text.split(/\s+/).filter(Boolean).length > 25) problems.push("tooWordy");
  if (!/^I rang/.test(text)) problems.push("clockVoice");
  if (!/negotiated/.test(text)) problems.push("hasTwist");
  if (!/won\.$/.test(text)) problems.push("punchLast");
  return problems;
}

const failed = validate(ENTRY);
if (failed.length > 0) {
  throw new Error(`entry failed checks: ${failed.join(", ")}`);
}
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");
console.log(`entry: ${ENTRY}`);
console.log(`chars: ${ENTRY.length}/${MAX_CHARS}`);
console.log(`wrote ${OUT_PATH}`);
