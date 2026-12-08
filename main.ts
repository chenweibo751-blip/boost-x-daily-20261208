// Entry program for the make.fun X boost bounty (2026-12-08 round).
// The entry itself is the four quote posts listed in POSTS.json;
// this program hands that list to the grader by copying it to /output.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
console.log('POSTS.json copied to output: 4 quote posts by @Xiaoci001');
