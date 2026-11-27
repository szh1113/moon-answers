// The Moon Finally Answers Back — u-mang-the-moon-finally-answers-back-781a7ec1
//
// The Moon, after a lifetime of being wished upon, finally answers: every
// night eight billion wishes go up, and nobody ever wished it good night in
// return. The joke is the reversal — the wisher becomes the one never wished
// upon — and it lands in one read: the nightly grind first, the turn last.
// ("Four billion years of wishes" was the first draft; it overreached —
// humans have only wished for a blink of the Moon's life. "Every night"
// is truer to its weary routine, and the two-beat cut makes the comeback
// land sooner.)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Every night, eight billion wishes. Not one of you has ever wished me good night.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate: 1–240 characters, not only whitespace (competition RULES.txt).
const chars = [...LINE].length;
if (chars < 1 || chars > 240 || !/\S/.test(LINE)) {
  throw new Error(`entry out of gate: ${chars} characters`);
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
