// Genera version.json: hash del contenido publicado y lista de archivos que la página refresca al cambiar de versión.
// Corre solo con `npm test`; con --check falla si version.json quedó desactualizado.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const recorrer = (d) => readdirSync(join(raiz, d)).flatMap((n) => {
  const p = d ? `${d}/${n}` : n;
  return statSync(join(raiz, p)).isDirectory() ? recorrer(p) : [p];
});
const files = ['index.html', ...recorrer('src'), ...recorrer('styles')].filter((f) => /\.(js|css|html)$/.test(f)).sort();
const h = createHash('sha1');
files.forEach((f) => h.update(f).update(readFileSync(join(raiz, f))));
const json = `${JSON.stringify({ v: h.digest('hex').slice(0, 12), files }, null, 1)}\n`;

const destino = join(raiz, 'version.json');
if (process.argv.includes('--check')) {
  let actual = '';
  try { actual = readFileSync(destino, 'utf8'); } catch {}
  if (actual !== json) { console.error('version.json desactualizado: corré npm test (o node tools/version.mjs)'); process.exit(1); }
} else writeFileSync(destino, json);
console.log(`version.json: ${JSON.parse(json).v} (${files.length} archivos)`);
