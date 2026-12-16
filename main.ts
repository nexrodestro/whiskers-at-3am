import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One line, dry cat voice: a secret planted in a shoe, never explained.
// Chosen by local head-to-head over 30 candidates (see candidates.md).
const line =
  "I threw up in one shoe. not saying which. this is now a morning activity for you.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
