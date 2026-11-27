// Versión nueva publicada: refresca la caché HTTP de cada archivo y recarga, sin que nadie tenga que forzar la recarga.
// GitHub Pages sirve todo con max-age=600 y la guía queda abierta horas; sin esto cada uno ve una mezcla vieja.
import { almacen } from './almacen.js';

const CLAVE = 'oa-version';
let pendiente = false;

async function ultima() {
  try {
    const r = await fetch(`version.json?t=${Date.now()}`, { cache: 'no-store' }); // ?t= saltea también la CDN
    return r.ok ? await r.json() : null;
  } catch { return null; }
}

// Devuelve true si había una versión nueva y ya quedó en la caché
async function revisar() {
  const v = await ultima();
  const actual = almacen.leer(CLAVE, null);
  if (!v || actual === v.v) return false;
  await Promise.all(v.files.map((f) => fetch(f, { cache: 'reload' }).catch(() => {})));
  almacen.guardar(CLAVE, v.v);
  return actual !== null; // primera visita: ya bajó todo de la red, no hace falta recargar
}

// Al abrir: recarga enseguida. Con la guía abierta: espera a la próxima navegación, para no cortar un simulacro a medias.
revisar().then((nueva) => nueva && location.reload());
addEventListener('hashchange', () => pendiente && location.reload());
const enSegundoPlano = () => !pendiente && revisar().then((nueva) => { pendiente = nueva; });
document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && enSegundoPlano());
setInterval(enSegundoPlano, 10 * 60 * 1000);
