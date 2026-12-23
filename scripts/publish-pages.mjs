// Builds the site for GitHub Pages and puts the result at the repo root, which Pages serves from the main branch.
// Usage: npm run pages   (then commit and push)
import { execSync } from 'node:child_process';
import { cpSync, rmSync, readdirSync, writeFileSync } from 'node:fs';

const BASE = '/yugone-website';
execSync('npx next build', { stdio: 'inherit', env: { ...process.env, NEXT_PUBLIC_BASE_PATH: BASE } });

// replace the previous build output at the root with the new one
for (const f of readdirSync('out')) rmSync(f, { recursive: true, force: true });
for (const f of readdirSync('out')) cpSync(`out/${f}`, f, { recursive: true });
writeFileSync('.nojekyll', ''); // let Pages serve the _next folder as it is
console.log('Built for GitHub Pages. Commit and push main to publish.');
