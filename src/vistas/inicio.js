// Portada: un Round Robin real abre la página; después, los cuatro parciales y el final con su avance.
import { $ } from '../nucleo/dom.js';
import { num } from '../nucleo/formato.js';
import { schedule } from '../algoritmos/so.js';
import { PARCIALES, MODULOS, LECCIONES, PREGUNTAS, ABIERTAS, leccionesDe, modulosDe } from '../temario/indice.js';
import { hechas, hechasDe, aciertos, paraRepasar, siguienteLeccion } from '../estudio/progreso.js';
import { OTRAS_GUIAS } from '../estudio/otras-guias.js';
import { marcos } from '../ui/marcos.js';
import { icono } from '../ui/iconos.js';

const REPO = 'https://github.com/Franco704/operando-ando';
const PROCESOS = [{ id: 'P1', arr: 0, burst: 5 }, { id: 'P2', arr: 1, burst: 3 }, { id: 'P3', arr: 2, burst: 4 }, { id: 'P4', arr: 3, burst: 2 }];

// Diagrama de Gantt por carriles: cada proceso espera (rayado) desde que llega hasta que termina, y corre (lleno) cuando tiene la CPU.
function gantt() {
  const r = schedule(PROCESOS, 'rr', 2);
  const T = r.gantt.at(-1).e;
  const carriles = r.rows.map((p, k) => `
    <div class="cpu-carril pc${k}">
      <span class="cpu-proc"><b>${p.id}</b><small>llega ${p.arr}, ráfaga ${p.burst}</small></span>
      <span class="cpu-pista" style="--t:${T}">
        <i class="cpu-espera" style="grid-column:${p.arr + 1} / ${p.fin + 1}"></i>
        ${r.gantt.filter((g) => g.id === p.id).map((g) => `<i class="cpu-corre" style="grid-column:${g.s + 1} / ${g.e + 1};--s:${g.s}"></i>`).join('')}
      </span>
    </div>`).join('');
  return `
    <figure class="cpu" style="--t:${T}">
      <div class="cpu-carriles" role="img" aria-label="Diagrama de Gantt de Round Robin con cuanto 2: ${r.gantt.map((g) => `${g.id} de ${g.s} a ${g.e}`).join(', ')}">
        ${carriles}
        <div class="cpu-eje" aria-hidden="true"><span></span><span class="cpu-ticks" style="--t:${T}">${Array.from({ length: T + 1 }, (_, i) => `<small>${i}</small>`).join('')}</span></div>
        <span class="cpu-cursor" aria-hidden="true"></span>
      </div>
      <figcaption>Round Robin con cuanto 2, calculado en vivo por el simulador de la guía: espera media ${num(r.avg.wait)}, respuesta media ${num(r.avg.resp)}, ${r.switches} cambios de contexto. <a href="#/algoritmos-de-planificacion">Probá con tus procesos</a></figcaption>
    </figure>`;
}

function filaModulo(m) {
  const total = leccionesDe(m.id).length, h = hechasDe(m.id), a = aciertos(m.id);
  return `<li><a class="mod" href="#/${leccionesDe(m.id)[0].id}">
    <span class="mod-tag">${m.tag}</span>
    <span class="mod-tit">${m.title}</span>
    <span class="mod-blurb">${m.blurb[0].toUpperCase()}${m.blurb.slice(1)}.</span>
    <span class="mod-estado">${marcos(h, total)}<small>${h === total ? 'Completo' : h ? `${h} de ${total} lecciones` : `${total} lecciones`}${a != null ? `, ${a} % de aciertos` : ''}</small></span>
  </a></li>`;
}

export function vistaInicio(main) {
  document.title = 'Operando Ando, guía de Sistemas Operativos';
  const sigue = siguienteLeccion();
  const nLabs = LECCIONES.reduce((n, l) => n + (l.labs?.length || 0), 0);
  const nEj = LECCIONES.reduce((n, l) => n + (l.exercises?.length || 0), 0);
  const repasar = paraRepasar().length;
  const flojo = MODULOS.map((m) => ({ m, s: aciertos(m.id) })).filter((x) => x.s != null && x.s < 70).sort((a, b) => a.s - b.s)[0];
  const cuantas = (u, lista, max) => Math.min(max, modulosDe(u.id).reduce((n, m) => n + lista.filter((q) => q.module === m.id).length, 0));

  main.innerHTML = `
    <article class="inicio">
      <section class="hero">
        <div class="hero-texto">
          <p class="hero-materia">Sistemas Operativos 2026, UTN-FRT</p>
          <h1>Del encendido al archivo</h1>
          <p class="lede">Los cuatro parciales son de opción múltiple y miden precisión: qué hace el kernel y qué no, cuándo hay cambio de contexto y cuándo de proceso, qué guarda un inodo. Esta guía sigue las diapositivas de la cátedra con ${LECCIONES.length} lecciones, ${nLabs} laboratorios, ${PREGUNTAS.length} preguntas como las del parcial, ${ABIERTAS.length} abiertas y ${nEj} ejercicios resueltos de los TP.</p>
          <div class="hero-acciones">
            <a class="btn primary" href="#/${sigue.id}">${hechas.size ? 'Seguir con' : 'Empezar con'} “${sigue.title}”</a>
            ${repasar ? `<a class="btn" href="#/repaso">Repasar ${repasar} ${repasar === 1 ? 'pregunta fallada' : 'preguntas falladas'}</a>` : '<a class="btn" href="#/simulacro">Hacer un simulacro</a>'}
          </div>
          ${flojo ? `<p class="flojo">Tu punto más flojo por ahora es <a href="#/quiz/${flojo.m.id}">${flojo.m.title}</a>, con ${flojo.s} % de aciertos.</p>` : ''}
        </div>
        ${gantt()}
      </section>

      ${PARCIALES.filter((u) => !u.all).map((u) => `
        <section class="parcial" data-u="${u.id}" aria-labelledby="t-${u.id}">
          <header class="parcial-cabeza">
            <h2 id="t-${u.id}">${u.title}<span>${u.name}</span></h2>
            <p>${u.tps}</p>
            <a class="btn sm" href="#/simulacro/${u.id}">Simulacro: ${cuantas(u, PREGUNTAS, 20)} preguntas y ${cuantas(u, ABIERTAS, 5)} abiertas</a>
          </header>
          <ul class="mods">${MODULOS.filter((m) => m.unit === u.id).map(filaModulo).join('')}</ul>
        </section>`).join('')}

      <section class="parcial final" data-u="final" aria-labelledby="t-final">
        <header class="parcial-cabeza">
          <h2 id="t-final">Final<span>Toda la materia</span></h2>
          <p>Escrito, con 5 preguntas para desarrollar (2 puntos cada una, aprobás con 6) y sin las exclusiones de temas de las diapositivas. Practicalo con el simulacro, que mezcla preguntas de toda la guía, y con las <a href="#/abiertas">preguntas abiertas</a>.</p>
          <a class="btn sm" href="#/simulacro/final">Simulacro del final</a>
        </header>
      </section>

      <section class="practica" aria-labelledby="t-practica">
        <h2 id="t-practica">Para practicar</h2>
        <ul>
          ${[
            ['#/videos', 'video', 'Videos de resumen', 'Uno por lección, de corrido y separados por parcial.'],
            ['#/abiertas', 'abiertas', 'Preguntas abiertas', 'Respondés con tus palabras y se corrige por conceptos.'],
            ['#/laboratorios', 'lab', 'Laboratorios', `Los ${nLabs} juntos: terminal, planificador, semáforos, banquero, memoria y disco.`],
            ['#/machete', 'machete', 'Machete', 'Comandos, llamadas al sistema, listas y cuentas para memorizar.'],
            ['#/apuntes', 'apuntes', 'Apuntes de compañeros', 'Teoría y resúmenes en PDF de Juana Vicente y Malena Musumeci.'],
            ['#/repaso', 'repasar', 'Repasar', 'Las preguntas que fallaste, hasta que las aciertes.'],
          ].map(([h, i, t, d]) => `<li><a href="${h}">${icono(i, 22)}<span><b>${t}</b>${d}</span></a></li>`).join('')}
        </ul>
      </section>

      <section class="como" aria-labelledby="t-como">
        <h2 id="t-como">Cómo estudiar con esta guía</h2>
        <ol>
          <li>Primero el video y las diapositivas, después el libro. Cada lección dice qué apartados de Silberschatz entran y cuáles no.</li>
          <li>En cada laboratorio, anticipá el resultado antes de ejecutar: qué proceso termina primero, cuántos fallos de página hay, si el estado es seguro.</li>
          <li>Leé la explicación de cada pregunta aunque aciertes: las opciones incorrectas son confusiones reales del parcial.</li>
          <li>Hacé los TP en la máquina virtual y compará con los ejercicios resueltos.</li>
          <li>Antes de cada parcial: su simulacro, el <a href="#/machete">machete</a> y lo que falles va a <a href="#/repaso">Repasar</a>.</li>
        </ol>
        <p class="atajos">Atajos de teclado: <kbd>←</kbd> y <kbd>→</kbd> para moverte entre lecciones, <kbd>/</kbd> para buscar.</p>
      </section>

      <section class="otras" aria-labelledby="t-otras">
        <div class="repo">
          <div><h2>El código está abierto</h2><p>Si encontrás un error o querés proponer una pregunta, abrí un issue en el repositorio.</p></div>
          <a class="btn" href="${REPO}" target="_blank" rel="noopener">Ver el repositorio en GitHub</a>
        </div>
        <h2 id="t-otras">Otras guías de la UTN</h2>
        ${OTRAS_GUIAS.map((g) => `<h3>${g.anio}</h3><ul class="guias">${g.guias.map(([n, d, slug]) => `<li><a href="https://franco704.github.io/${slug}/" target="_blank" rel="noopener"><b>${n}</b><span>${d}</span></a><a class="guia-repo" href="https://github.com/Franco704/${slug}" target="_blank" rel="noopener" aria-label="Repositorio de ${n}">Repositorio</a></li>`).join('')}</ul>`).join('')}
      </section>
    </article>`;
  // El primer recorrido del Gantt arranca cuando el diagrama ya está en pantalla
  requestAnimationFrame(() => $('.cpu', main)?.classList.add('corriendo'));
}
