#!/usr/bin/env node
/*
 * logos.mjs: fetch brand marks from npm packages and print inline SVG.
 * It fetches and reports. It never decides the design.
 *
 * Setup once, in the folder you run it from:
 *   npm install simple-icons @iconify-json/logos
 *
 * Usage:
 *   node scripts/logos.mjs GitHub Vercel "Visual Studio Code" Acme=#3B7DDD --out logos.json
 *
 * Name=#hex sets the monogram color for a brand that no package has.
 * Order tried: @iconify-json/logos (full color), simple-icons (single color), then a monogram.
 * Output: JSON map { name: { source, svg, svgDark, needsTile } } to --out or stdout.
 * The source of every logo is printed on stderr, so the reply can say which were monograms.
 * svg is inline markup with width and height removed and the viewBox kept.
 * svgDark is the variant for the dark theme. needsTile is true when a mark may vanish on navy,
 * so put it on a small white rounded tile.
 */
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const require = createRequire(path.join(process.cwd(), 'noop.js'));
const args = process.argv.slice(2);
const outIdx = args.indexOf('--out');
const outFile = outIdx >= 0 ? args.splice(outIdx, 2)[1] : null;
if (!args.length) {
  console.error('Usage: node scripts/logos.mjs Name [Name=#hex ...] [--out logos.json]');
  process.exit(1);
}

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

function tryLoad(fn, hint) {
  try { return fn(); } catch { console.error(`Package missing or unreadable: ${hint}. Run: npm install ${hint}`); return null; }
}

// @iconify-json/logos: icons.json with { icons: { name: { body, width?, height? } }, width, height }
const iconify = tryLoad(() => JSON.parse(readFileSync(require.resolve('@iconify-json/logos/icons.json'), 'utf8')), '@iconify-json/logos');
const iconifyIndex = new Map();
if (iconify) {
  for (const key of Object.keys(iconify.icons)) {
    const base = norm(key.replace(/-(icon|wordmark|official|full|text)$/g, ''));
    const rank = /-icon$/.test(key) ? 0 : /-wordmark$/.test(key) ? 2 : 1; // prefer the mark over the wordmark
    const prev = iconifyIndex.get(base);
    if (!prev || rank < prev.rank) iconifyIndex.set(base, { key, rank });
  }
}

// simple-icons: objects with { title, slug, hex, path }
const si = tryLoad(() => require('simple-icons'), 'simple-icons');
const siIndex = new Map();
if (si) {
  for (const v of Object.values(si)) {
    if (v && typeof v === 'object' && v.path && v.slug) { siIndex.set(norm(v.slug), v); siIndex.set(norm(v.title), v); }
  }
}

const luminance = (hex) => {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

function fromIconify(name) {
  const hit = iconifyIndex.get(norm(name));
  if (!hit) return null;
  const ic = iconify.icons[hit.key];
  const w = ic.width ?? iconify.width ?? 16;
  const h = ic.height ?? iconify.height ?? 16;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img"><title>${esc(name)}</title>${ic.body}</svg>`;
  const darkFills = /fill="#(0{3}|0{6}|1[0-9a-f]1[0-9a-f]1[0-9a-f]|2[0-3]2[0-3]2[0-3])"|fill="(black|currentColor)"/i.test(ic.body);
  return { source: `@iconify-json/logos:${hit.key}`, svg, svgDark: svg, needsTile: darkFills };
}

function fromSimpleIcons(name) {
  const ic = siIndex.get(norm(name));
  if (!ic) return null;
  const mk = (fill) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img"><title>${esc(ic.title)}</title><path fill="#${fill}" d="${ic.path}"/></svg>`;
  const hex = ic.hex.toLowerCase();
  const tooDarkOnNavy = luminance(hex) < 0.12;
  return { source: `simple-icons:${ic.slug}`, svg: mk(hex), svgDark: mk(tooDarkOnNavy ? 'ffffff' : hex), needsTile: false };
}

function monogram(name, hex) {
  const color = (hex || ('' + [...name].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7).toString(16).padStart(6, '0').slice(0, 6))).replace('#', '').padEnd(6, '0').slice(0, 6);
  const ink = luminance(color) > 0.4 ? '1b1b2f' : 'ffffff';
  const letter = esc([...name.trim()][0].toUpperCase());
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" role="img"><title>${esc(name)} (monogram, no real logo found)</title><circle cx="24" cy="24" r="24" fill="#${color}"/><text x="24" y="24" text-anchor="middle" dominant-baseline="central" font-family="Inter, system-ui, sans-serif" font-size="26" font-weight="700" fill="#${ink}">${letter}</text></svg>`;
  return { source: 'monogram', svg, svgDark: svg, needsTile: false };
}

const result = {};
for (const raw of args) {
  const [name, hex] = raw.split('=');
  const logo = (iconify && fromIconify(name)) || (si && fromSimpleIcons(name)) || monogram(name, hex);
  result[name] = logo;
  console.error(`${name}: ${logo.source}${logo.needsTile ? ' (put on a white tile in dark)' : ''}`);
}
const json = JSON.stringify(result, null, 2);
if (outFile) { writeFileSync(outFile, json); console.error(`Wrote ${outFile}`); } else console.log(json);
