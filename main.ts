// The Twin Observatory — hand-in program for the make.fun spot-the-difference
// bounty. Node 22, standard library only. It copies this repository's game/
// and screenshots/ folders into the output directory and writes dossier.json
// there with the vendored make.fun library, exactly as the kit describes.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail loudly rather than hand in a hollow entry: the game and its
// screenshots must sit beside this file before anything is copied.
for (const needed of ['game/index.html', 'screenshots']) {
  if (!existsSync(join(here, needed))) {
    throw new Error(`missing ${needed} beside main.ts — nothing to hand in`);
  }
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
});
writeFileSync(join(out, 'dossier.json'), dossier);

// A short, sorted receipt for the console. The dossier bytes themselves
// come only from buildDossier, so two runs write identical output.
const shots = readdirSync(join(out, 'screenshots')).sort();
console.log(`handed in: game/ + ${shots.length} screenshots (${shots.join(', ')})`);
console.log(`dossier.json written (${dossier.length} bytes) to ${out}`);
