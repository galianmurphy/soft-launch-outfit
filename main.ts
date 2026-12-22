// Entry for make.fun "The Funniest One-Line Excuse for Wearing Pajamas All Day".
// Writes exactly one line (1-200 chars) to /output/entry.txt.
// Locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = `These aren't pajamas, they're a soft-launch outfit — I'm A/B testing comfort against productivity, and the data, like me, has declined to get up.`;

if ([...line].length < 1 || [...line].length > 200) throw new Error(`bad length: ${[...line].length}`);
if (line.includes('\n')) throw new Error('line must be one line');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote ${[...line].length} chars`);
