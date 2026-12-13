// The Funniest One-Line Note You'd Stick on a Bathroom Mirror
// Slug: u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31
// Gate: entry.txt 1-140 chars, ONE line: note you'd stick on bathroom mirror for kid/partner/housemate to find in morning.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Morning reminder: you're loved, you're late, and that's my toothbrush.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
