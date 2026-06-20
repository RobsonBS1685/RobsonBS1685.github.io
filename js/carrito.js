// ============================================================
// CARRITO.JS — Lógica del carrito de compras
// ============================================================

const Carrito = (() => {
  let items = [];
  
  // Callbacks para actualizar la UI
  const listeners = [];

  function onUpdate(cb) { listeners.push(cb); }
  function _notify() { listeners.forEach(cb => cb(items)); }

  function agregar(producto) {
    const existente = items.find(i => i.id === producto.id);
    if (existente) {
      existente.qty++;
    } else {
      items.push({ ...producto, qty: 1 });
    }
    _notify();
    _guardar();
  }

  function quitar(id) {
    items = items.filter(i => i.id !== id);
    _notify();
    _guardar();
  }

  function cambiarCantidad(id, delta) {
    const item = items.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) quitar(id);
    else { _notify(); _guardar(); }
  }

  function total() {
    return items.reduce((sum, i) => sum + i.precio * i.qty, 0);
  }

  function cantidad() {
    return items.reduce((sum, i) => sum + i.qty, 0);
  }

  function _guardar() {
    try { sessionStorage.setItem('carrito', JSON.stringify(items)); } catch (e) {}
  }

  function _cargar() {
    try {
      const data = sessionStorage.getItem('carrito');
      if (data) items = JSON.parse(data);
    } catch (e) {}
  }

  _cargar();

  return { agregar, quitar, cambiarCantidad, total, cantidad, onUpdate, getItems: () => items };
})();

// ============================================================
// UI del carrito (drawer)
// ============================================================

function iniciarCarritoUI() {
  const overlay   = document.getElementById('cartOverlay');
  const drawer    = document.getElementById('cartDrawer');
  const closeBtn  = document.getElementById('cartClose');
  const navBtn    = document.getElementById('navCartBtn');
  const badge     = document.getElementById('cartBadge');
  const itemsEl   = document.getElementById('cartItems');
  const totalEl   = document.getElementById('cartTotal');
  const checkoutBtn = document.getElementById('btnCheckout');

  if (!overlay || !drawer) return;

  // Abrir / cerrar
  function abrirCarrito() {
    overlay.classList.add('open');
    drawer.classList.add('open');
    document.body.style.overflow = 'hidden';
    renderItems();
  }
  function cerrarCarrito() {
    overlay.classList.remove('open');
    drawer.classList.remove('open');
    document.body.style.overflow = '';
  }

  navBtn?.addEventListener('click', abrirCarrito);
  overlay?.addEventListener('click', cerrarCarrito);
  closeBtn?.addEventListener('click', cerrarCarrito);

  // Actualizar badge
  Carrito.onUpdate((items) => {
    const n = Carrito.cantidad();
    if (badge) {
      badge.textContent = n;
      badge.dataset.count = n;
      badge.classList.add('bump');
      setTimeout(() => badge.classList.remove('bump'), 300);
    }
    renderItems();
  });

  function renderItems() {
    if (!itemsEl) return;
    const items = Carrito.getItems();

    if (items.length === 0) {
      itemsEl.innerHTML = `<p class="cart-empty">Tu carrito está vacío.<br>Explora nuestros productos ✨</p>`;
    } else {
      itemsEl.innerHTML = items.map(item => `
        <div class="cart-item" data-id="${item.id}">
          <img class="cart-item-img" src="${item.imagen}" alt="${item.nombre}"
               onerror="this.src=''" style="background:var(--purple-bg)">
          <div class="cart-item-info">
            <div class="cart-item-name">${item.nombre}</div>
            <div class="cart-item-price">$${item.precio.toLocaleString('es-CL')}</div>
            <div class="cart-item-qty">
              <button class="qty-btn" data-action="menos" data-id="${item.id}">−</button>
              <span class="qty-num">${item.qty}</span>
              <button class="qty-btn" data-action="mas" data-id="${item.id}">+</button>
            </div>
          </div>
          <button class="cart-item-remove" data-id="${item.id}" title="Eliminar">✕</button>
        </div>
      `).join('');

      // Eventos
      itemsEl.querySelectorAll('.qty-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = parseInt(btn.dataset.id);
          Carrito.cambiarCantidad(id, btn.dataset.action === 'mas' ? 1 : -1);
        });
      });
      itemsEl.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', () => Carrito.quitar(parseInt(btn.dataset.id)));
      });
    }

    if (totalEl) {
      totalEl.textContent = `$${Carrito.total().toLocaleString('es-CL')}`;
    }
  }

  // Checkout (placeholder)
  checkoutBtn?.addEventListener('click', () => {
    if (Carrito.cantidad() === 0) return;
    alert('🛒 Función de pago en desarrollo. Contáctanos por formulario para coordinar tu compra.');
  });

  // Render inicial
  renderItems();
  if (badge) {
    badge.textContent = Carrito.cantidad();
    badge.dataset.count = Carrito.cantidad();
  }
}

// ============================================================
// Botones "Agregar al carrito" en la tienda
// ============================================================
function iniciarBotonesAgregar() {
  document.querySelectorAll('.btn-add').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      const producto = PRODUCTOS.find(p => p.id === id);
      if (!producto) return;

      Carrito.agregar(producto);

      // Feedback visual
      const original = btn.textContent;
      btn.textContent = '✓ Agregado';
      btn.classList.add('added');
      setTimeout(() => {
        btn.textContent = original;
        btn.classList.remove('added');
      }, 1500);
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  iniciarCarritoUI();
  iniciarBotonesAgregar();
});
