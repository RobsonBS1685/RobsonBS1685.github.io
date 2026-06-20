// ============================================================
// TIRADA-GUIA.JS — Carta Guía / Consejo del Día
// ============================================================

(function () {
  const btnGuia   = document.getElementById('btnGuia');
  const wrapGuia  = document.getElementById('wrapGuia');
  const resultBox = document.getElementById('resultGuia');

  if (!btnGuia) return;

  // Comprobamos si ya se sacó carta hoy (guardamos en sessionStorage)
  const HOY = new Date().toDateString();
  const guardada = sessionStorage.getItem('cartaGuia');
  
  if (guardada) {
    try {
      const datos = JSON.parse(guardada);
      if (datos.fecha === HOY) {
        // Ya se tiró hoy, mostrar directamente
        renderGuia(datos.carta);
        return;
      }
    } catch (e) { /* ignorar */ }
  }

  btnGuia.addEventListener('click', iniciarGuia);

  function iniciarGuia() {
    const carta = barajarYElegir(1)[0];

    // Guardar en session
    sessionStorage.setItem('cartaGuia', JSON.stringify({ fecha: HOY, carta }));

    btnGuia.style.display = 'none';
    renderGuia(carta);
  }

  function renderGuia(carta) {
    wrapGuia.innerHTML = '';
    resultBox.classList.remove('show');
    resultBox.innerHTML = '';

    // Card visual
    const cardWrap = document.createElement('div');
    cardWrap.className = 'guia-card-wrap';

    const cardEl = crearElementoCarta(carta, 0, 'Guía');
    cardEl.style.width = '180px';

    cardEl.addEventListener('click', () => {
      revelarCarta(cardEl);
      setTimeout(() => mostrarMensajeGuia(carta), 700);
    }, { once: true });

    const hint = document.createElement('p');
    hint.className = 'sec-hint';
    hint.textContent = 'Haz clic en la carta para revelar tu consejo';

    cardWrap.appendChild(cardEl);
    cardWrap.appendChild(hint);
    wrapGuia.appendChild(cardWrap);

    // Si ya estaba revelada (viene de sessionStorage)
    if (carta._revelada) {
      revelarCarta(cardEl);
      mostrarMensajeGuia(carta);
    }

    if (btnGuia) btnGuia.style.display = 'none';
    wrapGuia.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function mostrarMensajeGuia(carta) {
    const consejo = generarConsejoGuia(carta);

    resultBox.innerHTML = `
      <div class="result-eyebrow">Tu consejo del día</div>
      <div class="rule-deco"><span>✧</span></div>
      <p class="result-text" style="margin-bottom:0.8rem">
        <strong>${carta.nombre}${carta.invertida ? ' (invertida)' : ''}</strong>
      </p>
      <p class="result-text">${consejo}</p>
      <p style="font-size:0.7rem;color:var(--text-pale);margin-top:1.2rem;letter-spacing:0.1em">
        Esta carta te acompañará durante el día de hoy.
      </p>
    `;
    resultBox.classList.add('show');
  }

  function generarConsejoGuia(carta) {
    const consejos = {
      0:  "Hoy es un buen día para atreverte a algo nuevo sin calcular demasiado. La espontaneidad es tu aliada.",
      1:  "Tienes más recursos de los que crees. Enfócate en un objetivo y actúa con intención.",
      2:  "Pausa antes de decidir. Tu intuición tiene información que tu mente racional aún no procesa.",
      3:  "Nutre algo hoy: un proyecto, una relación, tu propio cuerpo. La abundancia comienza en ti.",
      4:  "Establece límites claros y actúa con autoridad. El orden te dará libertad.",
      5:  "Busca consejo en alguien con experiencia. No tienes que reinventar la rueda.",
      6:  "Una elección del corazón te espera. Elige desde tus valores, no desde el miedo.",
      7:  "Hoy, la disciplina y el enfoque te llevarán lejos. Mantén el rumbo sin distracciones.",
      8:  "La fuerza que necesitas ya está dentro de ti. No necesitas forzar; guía con compasión.",
      9:  "Busca un momento de soledad y silencio. Las respuestas que necesitas vienen del interior.",
      10: "Los ciclos giran. Lo que parece difícil hoy cambiará. Confía en el movimiento de la vida.",
      11: "Actúa con honestidad y ecuanimidad. El karma está activo: lo que des, recibirás.",
      12: "Suelta el control sobre algo. La rendición consciente abre nuevas perspectivas.",
      13: "Algo debe terminar para que algo mejor comience. No temas el final: es una puerta.",
      14: "Busca el equilibrio entre dos extremos que hoy se presentan. La moderación es tu guía.",
      15: "Observa qué hábito o pensamiento te tiene atrapado. Reconocerlo es el primer paso para liberarte.",
      16: "Algo puede derrumbarse hoy, pero lo que caiga no era tuyo para siempre. Confía en el proceso.",
      17: "Mantén la esperanza aunque las cosas parezcan lentas. Estás siendo renovado/a.",
      18: "No todo es lo que parece. Antes de reaccionar, verifica. Tu imaginación puede estar añadiendo drama.",
      19: "Un día lleno de energía y claridad. Celebra lo que has logrado y comparte tu luz.",
      20: "Hay un llamado en tu interior que has estado ignorando. Hoy, escúchalo.",
      21: "Celebra hasta donde has llegado. Estás más cerca del cierre de un ciclo importante de lo que crees."
    };

    const base = consejos[carta.id] || carta.significado;
    if (carta.invertida) {
      return `${base} Sin embargo, al estar invertida, te invita a cuestionar si estás resistiendo este mensaje. Quizás es exactamente lo que más necesitas hoy.`;
    }
    return base;
  }
})();
