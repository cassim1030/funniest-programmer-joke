// The One-Liner Room: Funniest Programmer Joke — make.fun program/v1 entry.
// Writes one line, at most 140 characters, to /output/entry.txt
// (the grader reads exactly that file; the gate refuses anything
// over 140 characters or only whitespace).
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  "I fixed the bug by deleting the feature. The tests pass, the users are furious, and my commit message says 'improved performance'.";

// Refuse to write an entry the gate would reject: the line must be
// non-blank and within the gate's 140-character limit.
if (LINE.trim().length === 0 || [...LINE].length > 140) {
  throw new Error('entry line fails the gate: blank or over 140 characters');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE + '\n', 'utf8');
