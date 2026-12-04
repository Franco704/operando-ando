// Todo el temario en orden de cursada, más las consultas que usan las vistas.
import { PARCIALES, MODULOS } from './catalogo.js';
import p1a from './primer-parcial/el-so-y-el-arranque.js';
import p1b from './primer-parcial/hardware-y-api.js';
import p1c from './primer-parcial/consola-y-c.js';
import p1d from './primer-parcial/parciales-anteriores.js';
import p2a from './segundo-parcial/llamadas-y-estructura.js';
import p2b from './segundo-parcial/procesos.js';
import p2c from './segundo-parcial/parciales-anteriores.js';
import p3a from './tercer-parcial/hilos-y-planificacion.js';
import p3b from './tercer-parcial/concurrencia-y-abrazo-mortal.js';
import p3c from './tercer-parcial/memoria.js';
import p3d from './tercer-parcial/parciales-anteriores.js';
import p4a from './cuarto-parcial/memoria-virtual.js';
import p4b from './cuarto-parcial/entrada-salida-y-almacenamiento.js';
import p4c from './cuarto-parcial/archivos-y-seguridad.js';
import p4d from './cuarto-parcial/parciales-anteriores.js';

export { PARCIALES, MODULOS };
export const LECCIONES = [p1a, p1b, p1c, p1d, p2a, p2b, p2c, p3a, p3b, p3c, p3d, p4a, p4b, p4c, p4d].flat();

// Todas las preguntas con id estable (lección:índice y lección:oN): el progreso guardado depende de estos ids.
export const PREGUNTAS = LECCIONES.flatMap((l) => (l.quiz || []).map((q, i) => ({ ...q, id: `${l.id}:${i}`, lesson: l, module: l.module })));
export const ABIERTAS = LECCIONES.flatMap((l) => (l.open || []).map((q, i) => ({ ...q, id: `${l.id}:o${i}`, lesson: l, module: l.module, open: true })));
export const preguntaPorId = Object.fromEntries([...PREGUNTAS, ...ABIERTAS].map((q) => [q.id, q]));

export const parcial = (id) => PARCIALES.find((u) => u.id === id);
export const modulo = (id) => MODULOS.find((m) => m.id === id);
export const leccionesDe = (modId) => LECCIONES.filter((l) => l.module === modId);
// El final integra todos los módulos
export const modulosDe = (u) => (parcial(u)?.all ? MODULOS : MODULOS.filter((m) => m.unit === u));
