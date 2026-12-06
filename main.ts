// One Line to Your Past Self Before That Trade — entry writer.
// Writes exactly one line (1-280 characters, no newline) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The line is specific on purpose: 3 a.m., 100x leverage, a memecoin, and rent money.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You, at 3 a.m. about to 100x long that memecoin with rent money: close the app — it's not a dip, it's your landlord's money becoming a stranger's exit liquidity.";

function main(): void {
  if (LINE.includes("\n") || LINE.length < 1 || LINE.length > 280) {
    throw new Error(`Line out of gate bounds: ${LINE.length} chars`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
  // Create the output dir if needed; never remove the dir itself (EBUSY trap).
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(`entry.txt written (${LINE.length} chars) to ${outDir}`);
}

main();
