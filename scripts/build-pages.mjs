#!/usr/bin/env node
/**
 * Builds the two language pages from one bilingual source.
 *
 *   src/index.html  ──►  index.html     (Greek, default)
 *                   ──►  en/index.html  (English)
 *
 * Source conventions
 *   .lang-el / .lang-en          element only exists in that language
 *   data-en-<attr>="…"           English value for <attr> (placeholder, alt, aria-label, content, href…)
 *   data-en-text="…"             English text content (e.g. <option>, <title>)
 *   data-el-<attr> / data-el-text  same, for the Greek page (rarely needed)
 *   {{SITE_URL}}                 replaced with SITE_URL below (empty → relative URLs)
 *
 * Asset paths (assets/, css/, images/, main.js) are prefixed with ../ on the English page.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';

// Set once the domain is known, e.g. 'https://orgacare.gr' (no trailing slash).
const SITE_URL = process.env.SITE_URL ?? 'https://orgacare.gr';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = readFileSync(join(root, 'src/index.html'), 'utf8');

const LANGS = {
  el: { out: 'index.html', depth: '', path: '/' },
  en: { out: 'en/index.html', depth: '../', path: '/en/' },
};
const ASSET_RE = /^(assets\/|css\/|images\/|main\.js)/;

function build(lang) {
  const other = lang === 'el' ? 'en' : 'el';
  const { depth } = LANGS[lang];
  const $ = cheerio.load(source, { decodeEntities: false });

  $('html').attr('lang', lang);

  // 1. Drop the other language, unwrap this one
  $(`.lang-${other}`).remove();
  $(`.lang-${lang}`).each((_, el) => {
    const $el = $(el);
    $el.removeClass(`lang-${lang}`);
    if (lang === 'en') $el.removeClass('hidden');
    if (!$el.attr('class')) $el.removeAttr('class');
  });

  // 2. Per-language attributes / text
  $('*').each((_, el) => {
    const attrs = { ...el.attribs };
    for (const [name, value] of Object.entries(attrs)) {
      const m = name.match(/^data-(el|en)-(.+)$/);
      if (!m) continue;
      const [, l, target] = m;
      if (l === lang) {
        if (target === 'text') $(el).text(value);
        else $(el).attr(target, value);
      }
      $(el).removeAttr(name);
    }
  });

  // 3. Asset paths for nested pages
  if (depth) {
    $('[src], [href], [srcset], [imagesrcset]').each((_, el) => {
      const $el = $(el);
      for (const a of ['src', 'href']) {
        const v = $el.attr(a);
        if (v && ASSET_RE.test(v)) $el.attr(a, depth + v);
      }
      for (const a of ['srcset', 'imagesrcset']) {
        const v = $el.attr(a);
        if (v) $el.attr(a, v.split(',').map((p) => {
          const t = p.trim();
          return ASSET_RE.test(t) ? depth + t : t;
        }).join(', '));
      }
    });
  }

  let html = $.html();
  html = html.replaceAll('{{SITE_URL}}', SITE_URL);
  html = html.replace(/^<!DOCTYPE html>/i, '<!DOCTYPE html>\n<!-- GENERATED FILE — edit src/index.html and run "npm run build" -->');

  const outPath = join(root, LANGS[lang].out);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html);

  const leftovers = (html.match(/lang-(el|en)\b|data-(el|en)-/g) || []).length;
  console.log(`✓ ${LANGS[lang].out}  (${(html.length / 1024).toFixed(0)} KB${leftovers ? `, ⚠ ${leftovers} leftover markers` : ''})`);
}

build('el');
build('en');
if (!SITE_URL) console.log('ℹ SITE_URL not set — canonical/hreflang/og URLs are relative. Set it once the domain is known.');
