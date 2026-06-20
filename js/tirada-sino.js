// ============================================================
// TIRADA-SINO.JS — Lógica de la tirada Sí o No
// ============================================================

(function () {
  const btnComenzar = document.getElementById('btnSiNo');
  const grid        = document.getElementById('gridSiNo');
  const resultBox   = document.getElementById('resultSiNo');
  const btnReset    = document.getElementById('resetSiNo');

  if (!btnComenzar) return; // No estamos en la página correcta

  let cartaElegida = null;

  btnComenzar.addEventListener('click', iniciarSiNo);
  if (btnReset) btnReset.addEventListener('click', resetSiNo);

  function iniciarSiNo() {
    // Elegir 1 carta
    cartaElegida = barajarYElegir(1)[0];
    grid.innerHTML = '';
    resultBox.classList.remove('show');
    btnComenzar.disabled = true;
    btnComenzar.textContent = 'Haz clic en la carta';

    const cardEl = crearElementoCarta(cartaElegida, 0, 'Tu respuesta');
    cardEl.style.width = '160px';
    cardEl.addEventListener('click', () => revelarYEvaluar(cardEl), { once: true });
    grid.appendChild(cardEl);

    // Scroll suave
    grid.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function revelarYEvaluar(cardEl) {
    revelarCarta(cardEl);
    setTimeout(() => mostrarResultadoSiNo(), 700);
  }

  function mostrarResultadoSiNo() {
    // Lógica: energía positiva = Sí, negativa = No, neutral = Quizás
    // Si está invertida, el efecto se opone
    let respuesta, clase, mensaje;

    const base = cartaElegida.energia;
    const inv  = cartaElegida.invertida;

    if ((base === 'positiva' && !inv) || (base === 'negativa' && inv)) {
      respuesta = 'Sí';
      clase = 'si';
      mensaje = `<em>${cartaElegida.nombre}</em> trae energía favorable. Las circunstancias están alineadas con tu deseo. Confía en el proceso y avanza.`;
    } else if ((base === 'negativa' && !inv) || (base === 'positiva' && inv)) {
      respuesta = 'No';
      clase = 'no';
      mensaje = `<em>${cartaElegida.nombre}</em>${inv ? ' invertida' : ''} advierte resistencia o un momento poco propicio. Puede ser tiempo de esperar, replantear o soltar.`;
    } else {
      respuesta = 'Quizás';
      clase = 'quiz';
      mensaje = `<em>${cartaElegida.nombre}</em> no da una respuesta clara aún. Hay variables en juego. Medita más sobre tu pregunta y vuelve a consultar.`;
    }

    resultBox.innerHTML = `
      <div class="result-eyebrow">La respuesta de las cartas</div>
      <div class="rule-deco"><span>—</span></div>
      <div class="sino-result ${clase}">${respuesta}</div>
      <p class="result-text">${mensaje}</p>
      <button class="btn-ghost" id="resetSiNo" style="margin-top:1.5rem">Nueva consulta</button>
    `;
    resultBox.classList.add('show');
    document.getElementById('resetSiNo').addEventListener('click', resetSiNo);
  }

  function resetSiNo() {
    grid.innerHTML = '';
    resultBox.classList.remove('show');
    resultBox.innerHTML = '';
    btnComenzar.disabled = false;
    btnComenzar.textContent = 'Consultar';
    cartaElegida = null;
  }
})();
