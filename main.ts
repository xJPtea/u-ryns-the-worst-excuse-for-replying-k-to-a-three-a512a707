import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line excuse for replying "k" to a three-paragraph message.
// Written from scratch for u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707.
const entry =
  "I wrote a 400-word reply, deleted it 7 times, and autocorrect shrank my whole emotional range down to k.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
