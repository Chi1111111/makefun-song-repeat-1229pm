import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "Fleetwood Mac's 'Dreams': the second Stevie Nicks sighs 'thunder only happens when it's raining' over that soft, walking bassline, my thumb restarts it before the chorus even lands.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (entry.includes("\n") || entry !== entry.trim()
    || entry.length < 1 || entry.length > 200) {
  throw new Error(`Entry must be one line of 1-200 characters; got ${entry.length}.`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.error(`Character count: ${entry.length} (limit 200, one line).`);
