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

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE + '\n', 'utf8');
