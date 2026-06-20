// ============================================================
// AGENDA.JS — Formulario de agenda de tiradas presenciales
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  const form     = document.getElementById('agendaForm');
  const success  = document.getElementById('agendaSuccess');
  const horarios = document.getElementById('horariosGrid');
  const fechaInput = document.getElementById('fecha');

  if (!form) return;

  // Fecha mínima: mañana
  if (fechaInput) {
    const manana = new Date();
    manana.setDate(manana.getDate() + 1);
    fechaInput.min = manana.toISOString().split('T')[0];
    fechaInput.addEventListener('change', generarHorarios);
  }

  // Generar horarios al elegir fecha
  function generarHorarios() {
    if (!horarios || !fechaInput.value) return;

    const fecha = new Date(fechaInput.value + 'T12:00:00');
    const dia   = fecha.getDay(); // 0=Dom, 6=Sab

    // Horarios disponibles según día
    const slots = dia === 0
      ? [] // Domingo cerrado
      : dia === 6
        ? ['10:00', '11:00', '12:00', '13:00', '14:00']
        : ['10:00', '11:00', '12:00', '15:00', '16:00', '17:00', '18:00', '19:00'];

    if (slots.length === 0) {
      horarios.innerHTML = '<p style="font-size:0.8rem;color:var(--error);grid-column:1/-1">Los domingos no atendemos. Por favor elige otro día.</p>';
      return;
    }

    // Simular algunos horarios ocupados aleatoriamente
    const ocupados = slots.filter(() => Math.random() < 0.25);

    horarios.innerHTML = slots.map(h => {
      const ocu = ocupados.includes(h);
      return `<button type="button" class="horario-btn${ocu ? ' ocupado' : ''}"
              data-hora="${h}" ${ocu ? 'disabled' : ''}>${h}</button>`;
    }).join('');

    horarios.querySelectorAll('.horario-btn:not(.ocupado)').forEach(btn => {
      btn.addEventListener('click', () => {
        horarios.querySelectorAll('.horario-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        document.getElementById('horaSeleccionada').value = btn.dataset.hora;
      });
    });
  }

  // Validación
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valido = true;

    const campos = [
      { id: 'agNombre',  errorId: 'errNombre',  msg: 'Ingresa tu nombre.' },
      { id: 'agEmail',   errorId: 'errEmail',   msg: 'Ingresa un email válido.', tipo: 'email' },
      { id: 'agTipo',    errorId: 'errTipo',    msg: 'Selecciona el tipo de tirada.' },
      { id: 'fecha',     errorId: 'errFecha',   msg: 'Selecciona una fecha.' },
    ];

    campos.forEach(({ id, errorId, msg, tipo }) => {
      const el  = document.getElementById(id);
      const err = document.getElementById(errorId);
      if (!el || !err) return;
      let ok = el.value.trim() !== '';
      if (tipo === 'email') ok = ok && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value);
      err.textContent = ok ? '' : msg;
      if (!ok) valido = false;
    });

    const hora = document.getElementById('horaSeleccionada')?.value;
    const errHora = document.getElementById('errHora');
    if (!hora) {
      if (errHora) errHora.textContent = 'Selecciona un horario.';
      valido = false;
    } else {
      if (errHora) errHora.textContent = '';
    }

    if (!valido) return;

    // Simular envío
    const btn = form.querySelector('.btn-form');
    btn.disabled = true;
    btn.textContent = 'Enviando...';

    setTimeout(() => {
      form.style.display = 'none';
      success.classList.add('show');
    }, 1200);
  });
});
