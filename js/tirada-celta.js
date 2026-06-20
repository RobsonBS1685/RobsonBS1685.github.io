// ============================================================
// TIRADA-CELTA.JS — Cruz Celta (10 cartas)
// ============================================================

(function () {
  const btnComenzar = document.getElementById('btnCelta');
  const layout      = document.getElementById('layoutCelta');
  const resultBox   = document.getElementById('resultCelta');

  if (!btnComenzar) return;

  let cartas = [];
  let reveladas = 0;

  btnComenzar.addEventListener('click', iniciarCelta);

  function iniciarCelta() {
    cartas = barajarYElegir(10);
    reveladas = 0;
    layout.innerHTML = '';
    resultBox.classList.remove('show');
    resultBox.innerHTML = '';
    btnComenzar.disabled = true;
    btnComenzar.textContent = 'Revela las cartas una a una';

    layout.className = 'celta-layout';

    cartas.forEach((carta, i) => {
      const pos = i + 1;
      const wrap = document.createElement('div');
      wrap.className = 'celta-card-wrap';
      wrap.dataset.pos = pos;

      const label = document.createElement('div');
      label.className = 'celta-pos-label';
      label.textContent = `${pos}. ${POS_CELTA[i].split(' ').slice(0,3).join(' ')}`;

      const cardEl = crearElementoCarta(carta, i, `${pos}`);

      cardEl.addEventListener('click', () => {
        if (cardEl.classList.contains('revealed')) return;
        revelarCarta(cardEl);
        reveladas++;
        if (reveladas === 10) {
          btnComenzar.textContent = 'Ver interpretación';
          btnComenzar.disabled = false;
          btnComenzar.onclick = mostrarResultadoCelta;
        }
      });

      wrap.appendChild(label);
      wrap.appendChild(cardEl);
      layout.appendChild(wrap);
    });

    layout.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function mostrarResultadoCelta() {
    const interpretacion = generarInterpretacion(cartas, POS_CELTA);

    resultBox.innerHTML = `
      <div class="result-eyebrow">Interpretación — Cruz Celta</div>
      <div class="rule-deco"><span>✦</span></div>
      <div class="result-text">${interpretacion}</div>
      <button class="btn-ghost" style="margin-top:1.5rem" onclick="location.reload()">Nueva tirada</button>
    `;
    resultBox.classList.add('show');
    resultBox.scrollIntoView({ behavior: 'smooth', block: 'start' });

    btnComenzar.disabled = true;
    btnComenzar.textContent = 'Tirada completada';
  }
})();
