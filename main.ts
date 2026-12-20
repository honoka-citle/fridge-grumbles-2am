import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The fridge's nightly grievance: the stare, the implied debt, and the
// cheese that was being saved for someone with standards.
const entryText =
  "2 a.m. again. He opens me, stares like I owe him money, then takes the cheese I was saving for someone with standards.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entryText}\n`, "utf8");
