// Indonesia in One Line — entry program (make.fun, program/v1, node22).
// Writes a single promotional line (max 280 characters) to /output/entry.txt.
// No dependencies, no network. The output directory is never deleted.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "At dawn on Mount Bromo, the sun climbs out of a smoking crater while satay smoke curls through the mist \u2014 and suddenly your return ticket feels like the only mistake you will make in Indonesia.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

try {
  mkdirSync(outDir, { recursive: true });
} catch (err) {
  console.error("could not create output directory:", err);
  process.exit(1);
}

try {
  writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
} catch (err) {
  console.error("could not write entry.txt:", err);
  process.exit(1);
}
