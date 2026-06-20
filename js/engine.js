// ============================================================
// ENGINE.JS — Motor de barajar, elegir y renderizar cartas
// ============================================================

/**
 * Baraja el array de arcanos y devuelve n cartas aleatorias.
 * Cada carta puede estar derecha o invertida.
 * @param {number} n - Cantidad de cartas a extraer
 * @returns {Array} Array de cartas con propiedad `invertida`
 */
function barajarYElegir(n) {
  const mezclado = [...ARCANOS].sort(() => Math.random() - 0.5);
  return mezclado.slice(0, n).map(carta => ({
    ...carta,
    invertida: Math.random() < 0.3  // 30% de probabilidad de estar invertida
  }));
}

/**
 * Construye el HTML de una carta (reverso + frente con flip).
 * @param {Object} carta - Datos de la carta
 * @param {number} index - Índice de la carta en la tirada
 * @param {string} backLabel - Etiqueta del reverso
 * @returns {HTMLElement}
 */
function crearElementoCarta(carta, index, backLabel = 'Arcana') {
  const div = document.createElement('div');
  div.className = 'tarot-card';
  div.dataset.index = index;

  div.innerHTML = `
    <div class="card-inner">
      <div class="card-back">
        <div class="back-pattern"></div>
        <div class="back-diamond"></div>
        <div class="back-line"></div>
        <span class="back-lbl">${backLabel}</span>
      </div>
      <div class="card-front">
        <span class="cf-num">${carta.glifo}</span>
        <div class="cf-accent"></div>
        ${carta.imagen
          ? `<img class="card-img" src="${carta.imagen}" alt="${carta.nombre}"
               onerror="this.style.display='none';this.nextElementSibling.style.display='block'">
             <span class="cf-glyph" style="display:none">${carta.glifo}</span>`
          : `<span class="cf-glyph">${carta.glifo}</span>`
        }
        <div class="cf-name">${carta.nombre}</div>
        <div class="cf-meaning">${carta.invertida ? carta.significadoInv : carta.significado}</div>
        ${carta.invertida ? `<div class="cf-rev">Invertida</div>` : ''}
      </div>
    </div>
  `;

  if (carta.invertida) div.classList.add('invertida');
  return div;
}

/**
 * Revela una carta con animación de flip.
 * @param {HTMLElement} cardEl
 */
function revelarCarta(cardEl) {
  if (cardEl.classList.contains('revealed')) return;
  cardEl.classList.add('revealed');
}

/**
 * Crea el HTML del cuadro de resultado/interpretación.
 * @param {string} containerId - ID del contenedor
 * @param {string} texto - Texto de interpretación
 */
function mostrarResultado(containerId, texto) {
  const box = document.getElementById(containerId);
  if (!box) return;
  box.querySelector('.result-text').innerHTML = texto;
  box.classList.add('show');
}

/**
 * Oculta y resetea el cuadro de resultado.
 * @param {string} containerId
 */
function ocultarResultado(containerId) {
  const box = document.getElementById(containerId);
  if (!box) return;
  box.classList.remove('show');
  box.querySelector('.result-text').innerHTML = '';
}

/**
 * Muestra estado de carga en el result box.
 * @param {string} containerId
 */
function mostrarCargando(containerId) {
  const box = document.getElementById(containerId);
  if (!box) return;
  box.querySelector('.result-text').innerHTML = `
    <div class="result-loading">
      <span>Las cartas hablan...</span>
      <div class="dot-pulse">
        <span></span><span></span><span></span>
      </div>
    </div>`;
  box.classList.add('show');
}

/**
 * Genera una interpretación textual combinada para una tirada.
 * @param {Array} cartas - Array de cartas elegidas
 * @param {Array} posiciones - Array de nombres de posiciones
 * @returns {string} HTML con la interpretación
 */
function generarInterpretacion(cartas, posiciones) {
  const partes = cartas.map((c, i) => {
    const pos = posiciones[i] || `Posición ${i + 1}`;
    const sig = c.invertida ? c.significadoInv : c.significado;
    return `<strong>${pos} — ${c.nombre}${c.invertida ? ' (invertida)' : ''}:</strong> ${sig}`;
  });
  return partes.join('<br><br>');
}
