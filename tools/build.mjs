// npm run build: bundles src/ into public/. The bundles are kept in the repository, so the server only has to be started.
import { build } from 'esbuild'; import { existsSync } from 'fs'; import { fileURLToPath } from 'url'; import path from 'path';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), dev = process.argv.includes('--dev'); process.chdir(root);
const base = { bundle: true, format: 'iife', target: 'es2022', minify: !dev, legalComments: 'none', logLevel: 'warning' };
await build({ ...base, entryPoints: ['src/world/worker.js'], outfile: 'public/worker.js' }); if (existsSync('src/main.js')) await build({ ...base, entryPoints: ['src/main.js'], outfile: 'public/game.js' }); if (dev) await build({ ...base, entryPoints: ['src/look.js'], outfile: 'public/look.js' }); console.log('built');
