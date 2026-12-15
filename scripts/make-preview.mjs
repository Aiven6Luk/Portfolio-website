// Buduje kopię strony do podglądu offline / jako artifact: wszystkie linki względne,
// strony jako pliki .html. Użycie: PREVIEW=1 astro build --outDir preview && node scripts/make-preview.mjs
import { readdir, readFile, writeFile, rename } from 'node:fs/promises';
import { join, relative, dirname, posix } from 'node:path';

const root = new URL('../preview/', import.meta.url).pathname;

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

// '/projekty/projekt-a/' -> 'projekty/projekt-a.html', '/' -> 'index.html', '/en/' -> 'en.html'
function toFile(pathname) {
  if (pathname === '/' || pathname === '') return 'index.html';
  if (pathname.startsWith('/assets/') || /\.[a-z0-9]+$/i.test(pathname)) return pathname.slice(1);
  return pathname.replace(/^\//, '').replace(/\/$/, '') + '.html';
}

function rel(fromFile, target) {
  const fromDir = posix.dirname(relative(root, fromFile).split('\\').join('/'));
  let r = posix.relative(fromDir === '.' ? '' : fromDir, target);
  return r || posix.basename(target);
}

for (const file of await walk(root)) {
  if (!/\.(html|css)$/.test(file)) continue;
  let src = await readFile(file, 'utf8');
  const fix = (url) => {
    if (!url.startsWith('/') || url.startsWith('//')) return url;
    const [path, hash = ''] = url.split('#');
    const target = toFile(path);
    if (file.endsWith('.html') && target === toFile('/') && path === '/' && hash && relative(root, file) === 'index.html') return `#${hash}`;
    return rel(file, target) + (hash ? `#${hash}` : '');
  };
  if (file.endsWith('.html')) {
    src = src.replace(/\b(href|src)="([^"]+)"/g, (_, a, u) => `${a}="${fix(u)}"`);
    src = src.replace(/\bsrcset="([^"]+)"/g, (_, set) =>
      `srcset="${set.split(',').map((s) => { const [u, d] = s.trim().split(/\s+/); return `${fix(u)} ${d ?? ''}`.trim(); }).join(', ')}"`);
  }
  if (file.endsWith('.html') && !src.includes('name="claude:search"')) {
    src = src.replace('</title>', '</title><meta name="claude:search" content="Szkic strony portfolio product designera: strona główna z projektami, sekcją o pracy z AI, o mnie i kontaktem oraz przykładowe case study. Biało-szary układ, duża czarna typografia DM Sans, pomarańczowy akcent. Treści projektów są przykładowe.">');
  }
  src = src.replace(/url\((['"]?)(\/[^)'"]+)\1\)/g, (_, q, u) => `url(${q}${fix(u)}${q})`);
  await writeFile(file, src);
}
// Hosting artifactów rezerwuje nazwy zaczynające się od "_": zmieniamy np. _slug_.css -> slug_.css.
const files = await walk(root);
const renames = files.filter((f) => posix.basename(f).startsWith('_')).map((f) => [f, join(dirname(f), posix.basename(f).replace(/^_+/, ''))]);
for (const [from, to] of renames) await rename(from, to);
if (renames.length) {
  for (const file of files.filter((f) => f.endsWith('.html'))) {
    let src = await readFile(file, 'utf8');
    for (const [from, to] of renames) src = src.split(posix.basename(from)).join(posix.basename(to));
    await writeFile(file, src);
  }
}
console.log('preview ready:', root);
