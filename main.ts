// Entry for make.fun's u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6.
// Writes one first-person text from an empty desk mug at 3 PM begging for a refill (<=160 chars).
// Round-2 pass: deadpan 3 PM mug text ending on the performance-review threat.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const LINE =
  '3 PM. You just took a slow, thoughtful sip of pure air. Walk me to the pot before I leave a brown ring on your performance review.';

if (
  LINE.trim().length < 1 ||
  LINE.length > 160 ||
  Buffer.byteLength(LINE, 'utf8') > 160 ||
  /[\r\n]/.test(LINE)
) {
  throw new Error(`invalid line length=${LINE.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), `${LINE}\n`, 'utf8');
