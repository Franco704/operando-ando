/* Parciales y módulos (temas) de la materia. Cada lección indica su módulo; cada módulo, su parcial. */
  // all: el simulacro toma preguntas de todos los módulos (el final integra la materia completa). tps: rótulo de la tarjeta del simulacro
  export const PARCIALES = [
    { id: 'p1', title: 'Primer parcial', name: 'Introducción, arranque y unidad 1', tps: 'Clases 0.1 a 1.1 · TP 1 y 2' },
    { id: 'p2', title: 'Segundo parcial', name: 'Llamadas al sistema, estructura y procesos', tps: 'Clases 1.2 a 3 · TP 3 y 5' },
    { id: 'p3', title: 'Tercer parcial', name: 'Hilos, planificación, concurrencia, abrazo mortal y memoria', tps: 'Caps. 4 a 8 · TP 4 a 8' },
    { id: 'p4', title: 'Cuarto parcial', name: 'Memoria virtual, E/S, almacenamiento y archivos', tps: 'Caps. 9 a 13 · TP 9 a 12' },
    { id: 'final', title: 'Final', name: 'Toda la materia', all: true, tps: 'Escrito: 5 preguntas para desarrollar' },
  ];

  // tag = de dónde sale (clase, capítulo de Silberschatz 7.ª ed., TP); stop = nombre corto para el recorrido de la portada
  export const MODULOS = [
    { id: 'intro', unit: 'p1', tag: 'Clases 0.1 y 1.0', title: 'El sistema operativo y la materia', stop: 'SO', blurb: 'qué es un SO (el kernel), sus tres funciones, objetivos, componentes del sistema informático y las reglas de la cátedra' },
    { id: 'arranque', unit: 'p1', tag: 'Clases 0.2 y 0.3', title: 'Arranque de una PC e instalación de un SO', stop: 'boot', blurb: 'almacenamiento, particiones, MBR y GPT, firmware BIOS y UEFI, NVRAM, cargador de arranque, imagen, medio y dual boot' },
    { id: 'hw', unit: 'p1', tag: 'Clase 1.0', title: 'CPU, contexto, interrupciones y modos', stop: 'IRQ', blurb: 'registros, contexto de ejecución, interrupciones y excepciones, vector de interrupciones, ISR, overhead y modo kernel/usuario' },
    { id: 'api', unit: 'p1', tag: 'Clase 1.1', title: 'Funciones, bibliotecas, interfaz, driver y API', stop: 'API', blurb: 'pila y llamadas a funciones, bibliotecas estáticas y dinámicas, interfaz, controlador de dispositivo y API' },
    { id: 'consola', unit: 'p1', tag: 'TP 1', title: 'Comandos de consola', stop: '$_', blurb: 'man y sus secciones, ls, cd, archivos, permisos, procesos, shell, variables de ambiente y PATH' },
    { id: 'c', unit: 'p1', tag: 'TP 2', title: 'C básico en Linux', stop: 'gcc', blurb: 'editar, compilar con gcc y -o, ejecutar con ./, programas del TP y la matriz recorrida por filas y por columnas' },
    { id: 'anteriores1', unit: 'p1', tag: 'Parciales 2020 a 2025', title: 'Parciales anteriores', stop: 'P1', blurb: 'preguntas de parciales anteriores que en 2026 son del primer parcial: el SO y el hardware que necesita, interrupciones, modos, jerarquía de memoria, consola y C' },
    { id: 'ls', unit: 'p2', tag: 'Clase 1.2', title: 'Llamadas al sistema', stop: 'LS', blurb: 'la API del SO, wrappers de biblioteca, man 2, números de LS, syscall() e int 0x80, VDSO' },
    { id: 'mp', unit: 'p2', tag: 'Clase 1.3', title: 'Multiprogramación, tiempo compartido y lotes', stop: 'MP', blurb: 'multiprogramación y su grado, multiprocesamiento, concurrencia, tiempo compartido, lotes, throughput y turnaround' },
    { id: 'estructura', unit: 'p2', tag: 'Unidad 2', title: 'Servicios y estructuras del SO', stop: 'µk', blurb: 'proceso como concepto inicial, servicios, CLI, GUI y lotes, estructura monolítica, en capas, microkernel, módulos e híbridos' },
    { id: 'procesos', unit: 'p2', tag: 'Unidad 3', title: 'Procesos', stop: 'PCB', blurb: 'PCB, estados, planificadores, cambio de contexto y de proceso, fork/exec/wait/exit, zombis, IPC, tuberías y señales' },
    { id: 'instalacion', unit: 'p2', tag: 'TP 3', title: 'Instalación de sistemas operativos', stop: 'ISO', blurb: 'máquina virtual, instalación de Windows y Linux, multiboot, GRUB, programas del sistema y de aplicación' },
    { id: 'admproc', unit: 'p2', tag: 'TP 5 (1 a 10)', title: 'Administración de procesos en Linux', stop: 'ps', blurb: 'ps, top y htop, estados de Linux, señales con kill, primer y segundo plano, jobs, fg y bg' },
    { id: 'anteriores2', unit: 'p2', tag: 'Parciales 2020 a 2025', title: 'Parciales anteriores', stop: 'P2', blurb: 'preguntas de parciales anteriores que en 2026 son del segundo parcial: llamadas al sistema, estructura, procesos, señales y comandos de procesos' },
    { id: 'hilos', unit: 'p3', tag: 'Cap. 4 · TP 4', title: 'Hilos', stop: 'TID', blurb: 'proceso moderno e hilo, qué comparten, ventajas, multinúcleo, concurrencia y paralelismo, modelos de hilos y señales' },
    { id: 'planif', unit: 'p3', tag: 'Cap. 5 · TP 6', title: 'Planificación de CPU', stop: 'RR', blurb: 'apropiativa y no apropiativa, despachador, parámetros, FCFS, SJF, prioridades, Round Robin, colas multinivel y multiprocesador' },
    { id: 'concurrencia', unit: 'p3', tag: 'Cap. 6 · TP 7', title: 'Concurrencia y sección crítica', stop: 'SC', blurb: 'condiciones de carrera, exclusión mutua, sección crítica, requisitos de una solución, soluciones de hardware y test-and-set' },
    { id: 'semaforos', unit: 'p3', tag: 'Cap. 6 · TP 8', title: 'Semáforos y monitores', stop: 'P/V', blurb: 'semáforos binarios y generales, wait y signal, espera activa y bloqueada, monitores y variables condición' },
    { id: 'deadlock', unit: 'p3', tag: 'Cap. 7 · TP 8', title: 'Abrazo mortal', stop: '⟲', blurb: 'condiciones necesarias, grafo de asignación de recursos, prevención, evitación y banquero, detección, recuperación e ignorarlo' },
    { id: 'memoria', unit: 'p3', tag: 'Cap. 8 · TP 5 (11 y 12)', title: 'Gestión de memoria', stop: 'MMU', blurb: 'carga y montaje dinámico, direcciones lógicas y físicas, MMU, asignación contigua, fragmentación, segmentación, paginación y TLB' },
    { id: 'anteriores3', unit: 'p3', tag: 'Parciales 2020 a 2025', title: 'Parciales anteriores', stop: 'P3', blurb: 'preguntas de parciales anteriores que en 2026 son del tercer parcial: hilos, planificación, concurrencia, semáforos, abrazo mortal y memoria' },
    { id: 'mv', unit: 'p4', tag: 'Cap. 9 · TP 9 y 10', title: 'Memoria virtual', stop: 'MV', blurb: 'paginación bajo demanda, fallo de página, copia durante escritura, sustitución FIFO, óptima y LRU, Belady, marcos, hiperpaginación y conjunto de trabajo' },
    { id: 'es', unit: 'p4', tag: 'Cap. 13 · TP de E/S', title: 'Sistemas de E/S', stop: 'E/S', blurb: 'subsistema de E/S del kernel, puertos, E/S mapeada en memoria y dedicada, sondeo, síncrona y asíncrona, búfer, caché, spooling y errores' },
    { id: 'almac', unit: 'p4', tag: 'Cap. 12', title: 'Almacenamiento masivo', stop: 'RAID', blurb: 'HDD, formato de bajo nivel, SSD, ópticos y cintas, conexión al host, NAS y SAN, planificación de disco y RAID 0, 1, 1+0 y 5' },
    { id: 'sa', unit: 'p4', tag: 'Caps. 11 y 10 · TP 11', title: 'Sistemas de archivos y archivos', stop: 'inodo', blurb: 'formateo, sectores y bloques, SA virtual, asignación contigua, enlazada, FAT e indexada, inodo, directorios, enlaces, rutas y montaje' },
    { id: 'seguridad', unit: 'p4', tag: 'TP 12 · 10.6', title: 'Protección y seguridad', stop: 'rwx', blurb: 'usuarios y grupos, /etc/passwd y shadow, permisos rwx en archivos y directorios, chmod, chown, sticky bit, SUID, SGID, ACL y desborde de buffer' },
    { id: 'anteriores', unit: 'p4', tag: 'Parciales 2020 a 2024', title: 'Parciales anteriores', stop: 'P4', blurb: 'preguntas de parciales anteriores (2020 a 2024) que siguen entrando en 2026: memoria virtual, E/S, almacenamiento, archivos y protección' },
  ];
