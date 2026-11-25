// Avance de un módulo dibujado como marcos de memoria: una celda por lección, ocupada si está hecha.
export const marcos = (hechas, total) => `<span class="marcos" role="img" aria-label="${hechas} de ${total} lecciones hechas">${
  Array.from({ length: total }, (_, i) => `<i${i < hechas ? ' class="ocupado"' : ''}></i>`).join('')}</span>`;
