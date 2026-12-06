// A working u-gendhis-one-line-one-excuse-cf344000 entry (Node 22, standard
// library only): it writes one fixed sentence, an excuse for a game studio
// that delayed its biggest game again, to /output/entry.txt.
// The gate takes UTF-8 text of 1 to 200 characters that is not only white
// space, and the judge reads exactly the bytes written, so write no line
// end you do not mean to show: the line is written with no trailing newline.
// The chosen line is 138 characters, one sentence.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  'We delayed the game again because the final boss unionised, and legally we cannot ship until his demands for a smaller health bar are met.';

// The gate takes 1 to 200 characters: refuse to write anything outside it
// rather than submit an entry the gate would score 0.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-200 gate`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE);
