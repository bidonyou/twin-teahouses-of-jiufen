// Twin Teahouses of Jiufen — dossier entry point.
//
// Running `node main.ts` from the repository root builds the make.fun
// dossier for the game in ./game and writes it to stdout as raw bytes.
// The dossier bundles the game sources plus the screenshots, exactly as
// the vendored kit defines it; this file only supplies the caps and the
// plumbing around that call.

import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { buildDossier } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

// Caps for this bounty: generous text budget so the whole single-file
// game fits, four screenshots at most, each under 256 KiB.
const CAPS: DossierCaps = {
  text_max_bytes: 512 * 1024,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 8,
  game_max_bytes: 1024 * 1024,
};

const here = dirname(fileURLToPath(import.meta.url));

function main(argv: string[]): number {
  if (argv.includes('--info')) {
    // Human-readable summary instead of the dossier bytes, handy when
    // checking the entry by hand before handing it in.
    const lines = [
      'Twin Teahouses of Jiufen',
      'A spot-the-difference game set in the lantern-lit lanes of Jiufen.',
      'Three scenes (teahouse lane, harbor lanterns, mountain train),',
      'seven differences hidden in each, five mistakes allowed,',
      'three hints in your pocket. Open game/index.html to play;',
      'it runs fully offline in a single file.',
    ];
    process.stdout.write(lines.join('\n') + '\n');
    return 0;
  }

  const dossier = buildDossier(here, CAPS);
  process.stdout.write(dossier);
  return 0;
}

process.exitCode = main(process.argv.slice(2));
