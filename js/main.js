// ============================================================
// MAIN.JS — Inicialización general, tirada clásica, formulario contacto
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ── Tirada clásica (index.html) ──────────────────────────
  iniciarTiradaClasica();

  // ── Tabs de tiradas (tiradas.html) ──────────────────────
  iniciarTabs();

  // ── Formulario de contacto ──────────────────────────────
  iniciarFormContacto();

  // ── Shop: renderizar productos ───────────────────────────
  renderShop();

  // ── Filtros de shop ──────────────────────────────────────
  iniciarFiltrosShop();

});

// ============================================================
// TIRADA CLÁSICA — 3 cartas (usada en index.html)
// ============================================================
function iniciarTiradaClasica() {
  const btnComenzar = document.getElementById('btnComenzar');
  const grid        = document.getElementById('cardsGrid');
  const resultBox   = document.getElementById('resultBox');
  const resultText  = document.getElementById('resultText');
  const btnReset    = document.getElementById('btnReset');
  const hint        = document.getElementById('readingHint');

  if (!btnComenzar || !grid) return;

  let cartas = [];
  let reveladas = 0;

  btnComenzar.addEventListener('click', () => {
    // Si hay cartas, hacer scroll
    if (cartas.length > 0) return;

    cartas = barajarYElegir(3);
    reveladas = 0;

    grid.innerHTML = '';
    if (resultBox) resultBox.classList.remove('show');

    // Grid de 3 columnas
    grid.style.gridTemplateColumns = 'repeat(3, 1fr)';

    // Labels de posición
    const posRow = document.querySelector('.pos-row');
    if (posRow) posRow.style.gridTemplateColumns = 'repeat(3, 1fr)';

    if (hint) hint.textContent = 'Haz clic en cada carta para revelarla';

    cartas.forEach((carta, i) => {
      const cardEl = crearElementoCarta(carta, i, 'Arcana');
      cardEl.addEventListener('click', () => {
        if (cardEl.classList.contains('revealed')) return;
        revelarCarta(cardEl);
        reveladas++;
        if (reveladas === 3) {
          setTimeout(() => {
            const texto = generarInterpretacion(cartas, POS_CLASICA);
            if (resultText) resultText.innerHTML = texto;
            if (resultBox)  resultBox.classList.add('show');
            if (hint) hint.textContent = '✦ Tu lectura está completa';
          }, 800);
        }
      });
      grid.appendChild(cardEl);
    });

    // Scroll suave a lectura
    document.getElementById('lectura')?.scrollIntoView({ behavior: 'smooth' });
    btnComenzar.textContent = 'Las cartas están listas';
    btnComenzar.disabled = true;
  });

  btnReset?.addEventListener('click', () => {
    cartas = [];
    reveladas = 0;
    grid.innerHTML = '';
    if (resultBox) resultBox.classList.remove('show');
    if (hint) hint.textContent = 'Haz clic en comenzar para barajar las cartas';
    btnComenzar.textContent = 'Comenzar mi lectura';
    btnComenzar.disabled = false;
  });
}

// ============================================================
// TABS de tiradas (tiradas.html)
// ============================================================
function iniciarTabs() {
  const tabs   = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.tirada-panel');

  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(`panel-${target}`)?.classList.add('active');
    });
  });
}

// ============================================================
// FORMULARIO DE CONTACTO
// ============================================================
function iniciarFormContacto() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valido = true;

    const reglas = [
      { id: 'nombre',  errId: 'errorNombre',  msg: 'Por favor ingresa tu nombre.', min: 2 },
      { id: 'email',   errId: 'errorEmail',   msg: 'Ingresa un email válido.', email: true },
      { id: 'consulta',errId: 'errorConsulta', msg: 'Selecciona un tipo de consulta.' },
      { id: 'mensaje', errId: 'errorMensaje', msg: 'Escribe tu mensaje (mín. 10 caracteres).', min: 10 },
    ];

    reglas.forEach(({ id, errId, msg, min, email }) => {
      const el  = document.getElementById(id);
      const err = document.getElementById(errId);
      if (!el || !err) return;
      let ok = el.value.trim().length > 0;
      if (min)   ok = ok && el.value.trim().length >= min;
      if (email) ok = ok && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value);
      err.textContent = ok ? '' : msg;
      if (!ok) valido = false;
    });

    if (!valido) return;

    const btn = form.querySelector('.btn-form');
    btn.disabled = true;
    btn.textContent = 'Enviando...';
    setTimeout(() => {
      form.style.display = 'none';
      if (success) success.classList.add('show');
    }, 1000);
  });
}

// ============================================================
// SHOP — Renderizar productos
// ============================================================
function renderShop() {
  const grid = document.getElementById('shopGrid');
  if (!grid || typeof PRODUCTOS === 'undefined') return;

  grid.innerHTML = PRODUCTOS.map(p => `
    <div class="product-card" data-categoria="${p.categoria}">
      <div class="product-img-wrap">
        <img class="product-img" src="${p.imagen}" alt="${p.nombre}"
             onerror="this.style.display='none'">
        <div class="product-img-placeholder">${p.nombre}</div>
      </div>
      <div class="product-info">
        <span class="product-category">${p.categoria}</span>
        <h3 class="product-name">${p.nombre}</h3>
        <p class="product-desc">${p.descripcion}</p>
        <div class="product-footer">
          <span class="product-price">$${p.precio.toLocaleString('es-CL')}</span>
          <button class="btn-add" data-id="${p.id}">Agregar</button>
        </div>
      </div>
    </div>
  `).join('');

  // Re-inicializar botones de agregar después de renderizar
  iniciarBotonesAgregar?.();
}

// ============================================================
// SHOP — Filtros
// ============================================================
function iniciarFiltrosShop() {
  const filtros = document.querySelectorAll('.filter-btn');
  const grid    = document.getElementById('shopGrid');

  if (!filtros.length || !grid) return;

  filtros.forEach(btn => {
    btn.addEventListener('click', () => {
      filtros.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.dataset.filter;
      const cards = grid.querySelectorAll('.product-card');
      cards.forEach(card => {
        card.style.display = (cat === 'todos' || card.dataset.categoria === cat)
          ? '' : 'none';
      });
    });
  });
}
