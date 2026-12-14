import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Bitcoin prints $45,850 next Friday: Dec 18 quarterly expiry hedging pins it under $47,500 resistance, and extreme-fear tax-loss selling caps every bounce.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
