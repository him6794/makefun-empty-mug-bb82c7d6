// Entry for make.fun's u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6.
// Writes one first-person text from an empty desk mug at 3 PM begging for a refill (<=160 chars).
// Second pass: tightened into a sharper 3 PM text message ending on "happy to help."
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const LINE =
  '3 PM check-in: I\'m down to a dried ring and pure resentment. Refill me before you reply "happy to help."';

if (LINE.trim().length < 1 || LINE.length > 160 || /[\r\n]/.test(LINE)) {
  throw new Error(`invalid line length=${LINE.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
