// The Midnight Observatory — hand-in program for the make.fun escape room bounty.
// Node standard library only. Copies this repository's game/ and screenshots/
// into the output folder ($MAKEFUN_OUTPUT_DIR outside the grader, /output inside
// it) and writes dossier.json with the kit's vendored buildDossier, so the
// judge's summary matches what the scorer rebuilds byte for byte.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repo = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

if (!existsSync(join(repo, 'game', 'index.html'))) {
  throw new Error('game/index.html is missing: the observatory has no door');
}
mkdirSync(out, { recursive: true });
cpSync(join(repo, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(repo, 'screenshots'))) {
  cpSync(join(repo, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(out, 'dossier.json'), dossier, { mode: 0o644 });
console.log('handed in: game/, screenshots/ and dossier.json written to ' + out);
