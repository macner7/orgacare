#!/usr/bin/env node
/**
 * Collects ONLY the public files into dist/ for upload (no src/, scripts/, node_modules/, package.json).
 * Run after `npm run build`. Assets are picked from what the built pages actually reference.
 */
import { readFileSync, rmSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const pages = ['index.html', 'en/index.html'];
const files = new Set([...pages, 'main.js', 'css/style.min.css', 'robots.txt', 'sitemap.xml']);

for (const page of pages) {
  const html = readFileSync(join(root, page), 'utf8');
  for (const m of html.matchAll(/(?:\.\.\/|\/)?(assets\/[\w./-]+\.(?:webp|png|jpe?g|svg|ico))/g)) files.add(m[1]);
}

rmSync(dist, { recursive: true, force: true });
let missing = 0;
for (const f of [...files].sort()) {
  const from = join(root, normalize(f));
  if (!existsSync(from)) { console.error(`✗ missing: ${f}`); missing++; continue; }
  mkdirSync(dirname(join(dist, f)), { recursive: true });
  copyFileSync(from, join(dist, f));
}
console.log(`✓ dist/ ready — ${files.size - missing} files${missing ? `, ${missing} missing` : ''}`);
if (missing) process.exit(1);
