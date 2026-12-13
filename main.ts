// One Line to Your Boss You'd Never Send — make.fun entry.
// One line, at most 200 characters: what you would say to your
// boss if there were no consequences, naming the exact moment.
// Node 22, standard library only. Writes the line to /output/entry.txt.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The exact moments stack up — the 2 a.m. "quick question?", the
// renamed final_v7_REAL file, the idea presented at the all-hands
// under the boss's name — and the verdict lands on the oldest
// office truth there is: this boss is the meeting that could
// have been an email.
const line =
  "You pinged 'quick question?' at 2 a.m., renamed my file final_v7_REAL, then presented my idea at the all-hands — congratulations, you're now the meeting that could've been an email.";

// Gate: UTF-8 text of 1 to 200 characters, not only white space.
// Count code points rather than UTF-16 units.
const charCount = [...line].length;
if (charCount < 1 || charCount > 200 || line.trim() === '') {
  console.error(`line out of gate range: ${charCount} chars`);
  process.exit(1);
}

// Brief guard: the exact moments and the verdict must all survive
// any future edit, on one trimmed line.
for (const part of ['2 a.m.', 'final_v7_REAL', 'all-hands', 'could\'ve been an email']) {
  if (!line.includes(part)) {
    console.error(`line lost a brief element: ${part}`);
    process.exit(1);
  }
}
if (/[\r\n]/.test(line) || line.trim() !== line) {
  console.error('line must be a single trimmed line');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), line, 'utf8');
console.log(line);
