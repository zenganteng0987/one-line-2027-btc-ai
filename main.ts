import { mkdirSync, writeFileSync } from "node:fs";

// One Line, 2027: The Bold Bitcoin and AI Call.
// Anchor (verified 5 Dec 2026): Bitcoin crashed to ~$42,000-$44,000 on 5 Dec
// 2026 (Coinbase ~$43,930, down ~16% in 24h), far below its ~$87,000 September
// high. AI anchor: Gartner/industry forecasts put AI agents in 40% of enterprise
// apps by end of 2026 and agents outnumbering humans in key enterprise
// functions by 2027. The line stakes a bold, checkable claim on both.
const LINE =
  "Bitcoin hits $150,000 in 2027 because AI agents, not humans, place most of its trades — and an AI-run fund beats the S&P 500 by 10 points.";

if (LINE.length === 0 || LINE.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
