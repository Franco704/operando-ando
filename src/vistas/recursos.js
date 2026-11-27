// Recursos para el parcial: todos los laboratorios, el machete, los apuntes compartidos y los videos de resumen.
import { $, irA } from '../nucleo/dom.js';
import { PARCIALES, MODULOS, LECCIONES, modulo, leccionesDe } from '../temario/indice.js';
import { montarLaboratorio } from '../laboratorios/indice.js';
import { MACHETE } from '../estudio/machete.js';

const PARCIALES_CURSADA = PARCIALES.filter((u) => !u.all);
const saltos = (prefijo) => `<nav class="filtro" aria-label="Ir a un parcial">${PARCIALES_CURSADA.map((u) => `<a class="btn sm" href="#${prefijo}-${u.id}" data-salto data-u="${u.id}">${u.title}</a>`).join('')}</nav>`;
// Los saltos dentro de la página no cambian la ruta
const activarSaltos = (main) => main.querySelectorAll('[data-salto]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); irA($(a.getAttribute('href'), main)); }));

export function vistaLaboratorios(main) {
  document.title = 'Laboratorios, Operando Ando';
  const todos = LECCIONES.flatMap((l) => (l.labs || []).map((c) => ({ c, l, m: modulo(l.module) })));
  main.innerHTML = `
    <article class="lesson labs-page">
      <h1>Laboratorios</h1>
      <p class="tldr">Los ${todos.length} laboratorios de la guía en un solo lugar. En cada uno, <mark>predecí</mark> el resultado (qué proceso sale primero, cuántos fallos de página, si el estado es seguro, qué muestra <code>ls -li</code>), después ejecutá y comprobá.</p>
      ${saltos('lab')}
      ${PARCIALES_CURSADA.map((u) => `<section class="labs-parcial" data-u="${u.id}" id="lab-${u.id}"><h2>${u.title}<span>${u.name}</span></h2>
        ${todos.filter((x) => x.m.unit === u.id).map((x) => `<div class="labs-item"><p class="labs-de">${x.m.tag}, <a href="#/${x.l.id}">${x.l.title}</a></p><div class="lab-mount" data-g="${todos.indexOf(x)}"></div></div>`).join('')}
      </section>`).join('')}
    </article>`;
  main.querySelectorAll('[data-g]').forEach((el) => montarLaboratorio(el, todos[+el.dataset.g].c));
  activarSaltos(main);
}

export function vistaMachete(main) {
  document.title = 'Machete, Operando Ando';
  const conFichas = (u) => MODULOS.filter((m) => m.unit === u.id && MACHETE.some((f) => f.m === m.id));
  main.innerHTML = `
    <article class="lesson machete-page">
      <h1>Machete</h1>
      <p class="tldr">Lo que conviene tener memorizado, parcial por parcial: comandos, llamadas al sistema, listas (estados, condiciones de Coffman, campos del PCB) y las pocas cuentas de la materia. El nombre de cada tema lleva a su lección.</p>
      ${saltos('mach')}
      ${PARCIALES_CURSADA.filter((u) => conFichas(u).length).map((u) => `<section data-u="${u.id}" id="mach-${u.id}"><h2>${u.title}<span>${u.name}</span></h2>
        ${conFichas(u).map((m) => `<h3><a href="#/${leccionesDe(m.id)[0].id}">${m.tag}: ${m.title}</a></h3>
          <dl class="fichas">${MACHETE.filter((f) => f.m === m.id).map((f) => `<div class="ficha"><dt>${f.n}</dt><dd>${f.f}${f.d ? `<small>${f.d}</small>` : ''}</dd></div>`).join('')}</dl>`).join('')}
      </section>`).join('')}
    </article>`;
  activarSaltos(main);
}

// Apuntes en PDF que compartieron otros estudiantes (se sirven tal cual desde apuntes/)
const APUNTES = [
  { autor: 'Juana Vicente',
    nota: '<p class="note warn">Son de la cursada <b>2025</b>: el programa, el orden de las clases o lo que entra en cada parcial pueden haber cambiado. Ante cualquier diferencia, valen las diapositivas de la cátedra 2026 y las lecciones de la guía.</p>',
    pdfs: [
      ['apuntes/juana-vicente-teoria-2025.pdf', 'Sistemas Operativos: teoría', '126 páginas. La teoría de la cursada clase por clase, del arranque de la PC a los sistemas de archivos.', '7,2 MB'],
      ['apuntes/juana-vicente-resumen-2025.pdf', 'SO25: resumen', '28 páginas. Resumen para los parciales, empezando por los conceptos del TP 0.', '1,2 MB'],
    ] },
  { autor: 'Malena Musumeci',
    pdfs: [
      ['apuntes/malena-musumeci-resumen.pdf', 'Resúmenes de Sistemas Operativos', '90 páginas. Toda la materia: funciones del SO, arranque con BIOS y UEFI, estructuras, procesos, hilos, planificación, concurrencia, interbloqueo, memoria y archivos.', '6,4 MB'],
    ] },
];

export function vistaApuntes(main) {
  document.title = 'Apuntes, Operando Ando';
  main.innerHTML = `
    <article class="lesson apuntes">
      <h1>Apuntes de compañeros</h1>
      <p class="tldr">Apuntes y resúmenes en PDF que armaron otros estudiantes cursando Sistemas Operativos y que compartieron para esta guía. ¡Gracias, ${APUNTES.map((a) => a.autor.split(' ')[0]).join(' y ')}!</p>
      ${APUNTES.map(({ autor, nota = '', pdfs }) => `<section><h2>${autor}</h2>${nota}
      <ul class="guias">${pdfs.map(([h, t, d, peso]) => `<li><a href="${h}" target="_blank" rel="noopener"><b>${t}</b><span>${d}</span></a><a class="guia-repo" href="${h}" download>Descargar PDF (${peso})</a></li>`).join('')}</ul></section>`).join('')}
    </article>`;
}

// #/videos o #/videos/<lección>: todos de corrido, agrupados por parcial
export function vistaVideos(main, desde) {
  let cur = Math.max(LECCIONES.findIndex((l) => l.id === desde), 0);
  document.title = 'Videos de resumen, Operando Ando';
  main.innerHTML = `
    <article class="lesson videos">
      <h1>Videos de resumen</h1>
      <p class="tldr">Un video corto por lección, separados por parcial. Se reproducen de corrido: cuando termina uno arranca el siguiente. Si algo no te cierra, abrí la lección de la que habla.</p>
      <div class="vid-player">
        <video controls playsinline preload="metadata"></video>
        <p class="vid-now"><span></span><a href="#/">Ir a la lección</a></p>
        <label class="vid-auto"><input type="checkbox" checked /> Reproducir el siguiente automáticamente</label>
      </div>
      ${PARCIALES_CURSADA.map((u) => `<section data-u="${u.id}"><h2>${u.title}<span>${u.name}</span></h2>
        <ol class="vid-list">${LECCIONES.map((l, i) => ({ l, i })).filter(({ l }) => modulo(l.module).unit === u.id).map(({ l, i }) => `<li><button type="button" data-i="${i}"><span class="n">${i + 1}</span>${l.title}</button><a href="#/${l.id}" aria-label="Lección: ${l.title}">Lección</a></li>`).join('')}</ol></section>`).join('')}
    </article>`;
  const video = $('video', main);
  const botones = [...main.querySelectorAll('.vid-list button')];
  const reproducir = (i, auto) => {
    cur = i;
    const l = LECCIONES[i];
    video.src = `videos/${l.id}.mp4`;
    if (auto) video.play().catch(() => {});
    document.body.dataset.unit = modulo(l.module).unit;
    $('.vid-now span', main).textContent = `${i + 1}. ${l.title}`;
    $('.vid-now a', main).href = `#/${l.id}`;
    botones.forEach((b) => b.toggleAttribute('aria-current', +b.dataset.i === i));
  };
  botones.forEach((b) => b.addEventListener('click', () => { reproducir(+b.dataset.i, true); video.scrollIntoView({ block: 'nearest' }); }));
  video.addEventListener('ended', () => { if ($('.vid-auto input', main).checked && cur < LECCIONES.length - 1) reproducir(cur + 1, true); });
  reproducir(cur, false);
}
