import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';

await build({
    entryPoints: ['src/app.ts'],
    bundle: true,
    format: 'iife',
    target: 'es2020',
    minify: true,
    sourcemap: false,
    legalComments: 'none',
    outfile: 'assets/app.min.js',
});

await build({
    entryPoints: ['css/style.css'],
    minify: true,
    outfile: 'css/style.min.css',
});

// Keep every page wired into the shared site directory + sitemap,
// so a fresh clone never ships disconnected pages.
execFileSync('python3', ['scripts/build_nav.py'], { stdio: 'inherit' });

console.log('built assets/app.min.js and css/style.min.css');
