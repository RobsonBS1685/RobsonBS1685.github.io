// ============================================================
// TIRADA-AMOR.JS — Tirada de Amor (5 cartas)
// ============================================================

(function () {
  const btnComenzar = document.getElementById('btnAmor');
  const grid        = document.getElementById('gridAmor');
  const labels      = document.getElementById('labelsAmor');
  const resultBox   = document.getElementById('resultAmor');

  if (!btnComenzar) return;

  let cartas = [];
  let reveladas = 0;

  btnComenzar.addEventListener('click', iniciarAmor);

  function iniciarAmor() {
    cartas = barajarYElegir(5);
    reveladas = 0;
    grid.innerHTML = '';
    if (labels) labels.innerHTML = '';
    resultBox.classList.remove('show');
    resultBox.innerHTML = '';
    btnComenzar.disabled = true;

    // Crear grid de 5 cartas
    grid.className = 'amor-grid';

    cartas.forEach((carta, i) => {
      const cardEl = crearElementoCarta(carta, i, 'Amor');
      cardEl.addEventListener('click', () => {
        if (cardEl.classList.contains('revealed')) return;
        revelarCarta(cardEl);
        reveladas++;
        if (reveladas === 5) {
          setTimeout(() => mostrarResultadoAmor(), 800);
        }
      });
      grid.appendChild(cardEl);
    });

    // Labels de posición
    if (labels) {
      labels.className = 'amor-pos-labels';
      POS_AMOR.forEach(pos => {
        const span = document.createElement('div');
        span.className = 'pos-tag';
        span.textContent = pos;
        labels.appendChild(span);
      });
    }

    grid.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function mostrarResultadoAmor() {
    const interpretacion = generarInterpretacion(cartas, POS_AMOR);

    // Análisis de energía general
    const positivas = cartas.filter(c => c.energia === 'positiva' && !c.invertida).length;
    const negativas = cartas.filter(c => c.energia === 'negativa' && !c.invertida).length;
    let tono;
    if (positivas >= 3) tono = 'La energía amorosa que rodea esta consulta es mayormente favorable. Hay apertura y potencial de conexión real.';
    else if (negativas >= 3) tono = 'Las cartas muestran desafíos importantes en esta relación. Puede haber bloqueos que requieren atención y honestidad.';
    else tono = 'La tirada muestra una situación compleja con luces y sombras. La relación tiene potencial, pero requiere trabajo consciente.';

    resultBox.innerHTML = `
      <div class="result-eyebrow">Lectura de amor</div>
      <div class="rule-deco"><span>♡</span></div>
      <p class="result-text" style="margin-bottom:1.2rem;font-style:normal;color:var(--purple-pale)">${tono}</p>
      <div class="result-text">${interpretacion}</div>
      <button class="btn-ghost" style="margin-top:1.5rem" onclick="location.reload()">Nueva tirada</button>
    `;
    resultBox.classList.add('show');
  }
})();
