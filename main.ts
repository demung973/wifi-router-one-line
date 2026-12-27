// Wi-Fi Drops at 99 Percent — make.fun one-liner entry.
// Writes the router's excuse, one line of at most 180 characters,
// to entry.txt in the output directory (MAKEFUN_OUTPUT_DIR, default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I carried your download to 99% out of loyalty; the final percent is where I teach patience, so consider this dropped connection character building.";

if (entry.length > 180) {
  throw new Error(`entry is ${entry.length} characters, over 180`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
