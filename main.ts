// One office joke, written verbatim to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Deterministic: same bytes on every run, no input, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "I turned in last Friday's report four days late, and my director thanked me for getting ahead on this week's.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, TEXT, "utf8");
