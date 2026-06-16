const API_URL = 'api.php';

const panelForm = document.getElementById('panelForm');
const form = document.getElementById('empleadoForm');
const formTitulo = document.getElementById('formTitulo');
const btnNuevo = document.getElementById('btnNuevo');
const btnCerrarForm = document.getElementById('btnCerrarForm');
const btnEliminar = document.getElementById('btnEliminar');
const tbody = document.getElementById('tbodyEmpleados');
const vacioMsg = document.getElementById('vacioMsg');
const buscador = document.getElementById('buscador');

let empleados = [];

// ---------- Cargar lista de empleados si no hay nada no mostrara ningun resultado ----------
async function cargarEmpleados() {
  const res = await fetch(API_URL);
  empleados = await res.json();
  renderTabla(empleados);
}

function renderTabla(lista) {
  tbody.innerHTML = '';

  if (lista.length === 0) {
    vacioMsg.classList.remove('is-hidden');
    return;
  }
  vacioMsg.classList.add('is-hidden');

  lista.forEach(e => {
    const tr = document.createElement('tr');

    const nombreCompleto = [e.nombre, e.apellido_paterno, e.apellido_materno]
      .filter(Boolean)
      .join(' ');

    tr.innerHTML = `
      <td>${e.numero_empleado || '—'}</td>
      <td>${nombreCompleto || '—'}</td>
      <td>${e.puesto || '—'}</td>
      <td>${e.area || '—'}</td>
      <td>${e.fecha_ingreso || '—'}</td>
      <td>${e.tipo_contrato || '—'}</td>
      <td><span class="chip chip--${e.estatus || 'Inactivo'}">${e.estatus || 'Sin estatus'}</span></td>
      <td class="row-actions">
        <button class="btn btn--ghost btn--small" data-edit="${e.id_empleado}">Editar</button>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

// ---------- Buscador puedes buscar por nombre u a si----------
buscador.addEventListener('input', () => {
  const q = buscador.value.toLowerCase().trim();
  if (!q) {
    renderTabla(empleados);
    return;
  }
  const filtrados = empleados.filter(e => {
    const texto = [
      e.nombre, e.apellido_paterno, e.apellido_materno,
      e.puesto, e.area, e.numero_empleado
    ].join(' ').toLowerCase();
    return texto.includes(q);
  });
  renderTabla(filtrados);
});

// ---------- Abrir / cerrar formulario ----------
function abrirFormulario(modo, empleado = null) {
  form.reset();
  document.getElementById('id_empleado').value = '';

  if (modo === 'nuevo') {
    formTitulo.textContent = 'Nuevo expediente';
    btnEliminar.classList.add('is-hidden');
  }

  if (modo === 'editar' && empleado) {
    formTitulo.textContent = 'Editar expediente';
    btnEliminar.classList.remove('is-hidden');

    Object.keys(empleado).forEach(key => {
      const input = form.elements[key];
      if (input) input.value = empleado[key] ?? '';
    });
    document.getElementById('id_empleado').value = empleado.id_empleado;
  }

  panelForm.classList.remove('is-hidden');
  panelForm.scrollIntoView({ behavior: 'smooth' });
}

function cerrarFormulario() {
  panelForm.classList.add('is-hidden');
  form.reset();
}

btnNuevo.addEventListener('click', () => abrirFormulario('nuevo'));
btnCerrarForm.addEventListener('click', cerrarFormulario);

// ---------- Editar (click en tabla) ----------
tbody.addEventListener('click', (ev) => {
  const id = ev.target.dataset.edit;
  if (!id) return;
  const empleado = empleados.find(e => String(e.id_empleado) === String(id));
  if (empleado) abrirFormulario('editar', empleado);
});

// ---------- Guardar (crear o actualizar) ----------
form.addEventListener('submit', async (ev) => {
  ev.preventDefault();

  const id = document.getElementById('id_empleado').value;
  const datos = {};
  new FormData(form).forEach((value, key) => {
    if (key !== 'id_empleado') datos[key] = value;
  });

  const url = id ? `${API_URL}?id=${id}` : API_URL;
  const metodo = id ? 'PUT' : 'POST';

  await fetch(url, {
    method: metodo,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos)
  });

  cerrarFormulario();
  cargarEmpleados();
});

// ---------- Eliminar ----------
btnEliminar.addEventListener('click', async () => {
  const id = document.getElementById('id_empleado').value;
  if (!id) return;

  const confirmar = confirm('¿Eliminar este expediente? Esta acción no se puede deshacer.');
  if (!confirmar) return;

  await fetch(`${API_URL}?id=${id}`, { method: 'DELETE' });
  cerrarFormulario();
  cargarEmpleados();
});

// ---------- Inicio ----------
cargarEmpleados();
