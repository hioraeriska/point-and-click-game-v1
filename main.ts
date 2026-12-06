// main.ts — hands The Saltlight Inn in to make.fun.
// Copies game/ and screenshots/ from this repository into the output
// directory and writes dossier.json with the kit's buildDossier.
// Node 22 standard library only. No arguments needed: input and output
// default from MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR, falling back to
// the current directory's game/ and screenshots/ and to /output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const repoDir = resolve(new URL('.', import.meta.url).pathname);
const inputDir = process.env.MAKEFUN_INPUT_DIR
  ? resolve(process.env.MAKEFUN_INPUT_DIR)
  : repoDir;
const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : '/output';

const gameSrc = join(inputDir, 'game');
const shotsSrc = join(inputDir, 'screenshots');

if (!existsSync(gameSrc)) {
  throw new Error('game/ not found under ' + inputDir);
}
if (!existsSync(shotsSrc)) {
  throw new Error('screenshots/ not found under ' + inputDir);
}

mkdirSync(outDir, { recursive: true });
cpSync(gameSrc, join(outDir, 'game'), { recursive: true });
cpSync(shotsSrc, join(outDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
if (dossier.length === 0) {
  throw new Error('buildDossier wrote an empty dossier');
}
writeFileSync(join(outDir, 'dossier.json'), dossier);
