// Elementos de la página
const tabla = document.getElementById('tabla-paises');
const vacio = document.getElementById('vacio');
const form = document.getElementById('form-pais');
const campoId = document.getElementById('pais-id');
const campoNombre = document.getElementById('nombre');
const campoCodigo = document.getElementById('codigo');
const campoCapital = document.getElementById('capital');
const tituloForm = document.getElementById('titulo-form');
const btnGuardar = document.getElementById('btn-guardar');
const btnCancelar = document.getElementById('btn-cancelar');
const aviso = document.getElementById('aviso');
const avisoConexion = document.getElementById('aviso-conexion');
const estadoApi = document.getElementById('estado-api');

document.getElementById('api-url').textContent = API_URL;

// ---------- Avisos ----------

let temporizadorAviso = null;

function mostrarAviso(texto, esError = false) {
  aviso.textContent = texto;
  aviso.className = esError ? 'aviso aviso-error' : 'aviso';
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => aviso.classList.add('oculto'), 6000);
}

function mostrarErrorConexion(texto) {
  avisoConexion.textContent = texto;
  avisoConexion.classList.remove('oculto');
  estadoApi.textContent = 'sin conexión';
  estadoApi.className = 'estado-api mal';
}

function quitarErrorConexion() {
  avisoConexion.classList.add('oculto');
  estadoApi.textContent = 'conectada';
  estadoApi.className = 'estado-api ok';
}

// ---------- Llamadas a la API ----------

async function pedir(ruta, opciones = {}) {
  const config = { method: opciones.method || 'GET' };

  if (opciones.cuerpo) {
    config.headers = { 'Content-Type': 'application/json' };
    config.body = JSON.stringify(opciones.cuerpo);
  }

  let respuesta;
  try {
    respuesta = await fetch(API_URL + ruta, config);
  } catch (e) {
    const error = new Error(
      'No se pudo conectar con el backend. Revisa que esté encendido y que la dirección de la API sea la correcta.'
    );
    error.sinConexion = true;
    throw error;
  }

  let datos = null;
  try {
    datos = await respuesta.json();
  } catch (e) {
    // la respuesta no trae JSON
  }

  if (!respuesta.ok) {
    const error = new Error((datos && datos.error) || `Error ${respuesta.status}`);
    error.estado = respuesta.status;
    error.detalle = datos && datos.detalle;
    throw error;
  }

  return datos;
}

// ---------- Tabla ----------

function celda(texto) {
  const td = document.createElement('td');
  td.textContent = texto === null || texto === undefined ? '' : texto;
  return td;
}

function dibujarTabla(paises) {
  tabla.innerHTML = '';

  paises.forEach((pais) => {
    const fila = document.createElement('tr');
    fila.append(celda(pais.id), celda(pais.nombre), celda(pais.codigo), celda(pais.capital));

    const acciones = document.createElement('td');
    acciones.className = 'acciones';

    const btnEditar = document.createElement('button');
    btnEditar.textContent = 'Editar';
    btnEditar.addEventListener('click', () => empezarEdicion(pais));

    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.className = 'peligro';
    btnEliminar.addEventListener('click', () => eliminarPais(pais));

    acciones.append(btnEditar, btnEliminar);
    fila.append(acciones);
    tabla.append(fila);
  });

  vacio.classList.toggle('oculto', paises.length > 0);
}

let cargando = false;

async function cargarPaises() {
  if (cargando) return;
  cargando = true;
  try {
    const paises = await pedir('/api/pais');
    dibujarTabla(paises);
    quitarErrorConexion();
  } catch (error) {
    // Si el backend no responde dejo la tabla como estaba y aviso arriba
    mostrarErrorConexion(error.message);
  } finally {
    cargando = false;
  }
}

// ---------- Formulario ----------

function limpiarErroresCampos() {
  ['nombre', 'codigo', 'capital'].forEach((campo) => {
    document.getElementById(`error-${campo}`).textContent = '';
    document.getElementById(campo).classList.remove('invalido');
  });
}

function mostrarErroresCampos(detalle) {
  detalle.forEach((d) => {
    const mensaje = document.getElementById(`error-${d.campo}`);
    const input = document.getElementById(d.campo);
    if (mensaje) mensaje.textContent = d.mensaje;
    if (input) input.classList.add('invalido');
  });
}

function reiniciarFormulario() {
  form.reset();
  campoId.value = '';
  tituloForm.textContent = 'Nuevo país';
  btnCancelar.classList.add('oculto');
  limpiarErroresCampos();
}

function empezarEdicion(pais) {
  limpiarErroresCampos();
  campoId.value = pais.id;
  campoNombre.value = pais.nombre;
  campoCodigo.value = pais.codigo;
  campoCapital.value = pais.capital || '';
  tituloForm.textContent = `Editando: ${pais.nombre}`;
  btnCancelar.classList.remove('oculto');
  campoNombre.focus();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

btnCancelar.addEventListener('click', reiniciarFormulario);

form.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  limpiarErroresCampos();

  const cuerpo = {
    nombre: campoNombre.value,
    codigo: campoCodigo.value,
    capital: campoCapital.value,
  };

  const editando = campoId.value !== '';
  const ruta = editando ? `/api/pais/${campoId.value}` : '/api/pais';

  btnGuardar.disabled = true;
  try {
    await pedir(ruta, { method: editando ? 'PUT' : 'POST', cuerpo });
    mostrarAviso(editando ? 'País modificado correctamente' : 'País creado correctamente');
    reiniciarFormulario();
    await cargarPaises();
  } catch (error) {
    if (Array.isArray(error.detalle)) {
      // Errores de validación de Joi: los muestro bajo cada campo
      mostrarErroresCampos(error.detalle);
      mostrarAviso('Revisa los campos marcados en rojo', true);
    } else {
      mostrarAviso(error.message, true);
    }
  } finally {
    btnGuardar.disabled = false;
  }
});

// ---------- Eliminar ----------

async function eliminarPais(pais) {
  if (!confirm(`¿Seguro que quieres eliminar a ${pais.nombre}?`)) return;

  try {
    await pedir(`/api/pais/${pais.id}`, { method: 'DELETE' });
    mostrarAviso(`${pais.nombre} fue eliminado`);
    if (campoId.value === String(pais.id)) reiniciarFormulario();
    await cargarPaises();
  } catch (error) {
    mostrarAviso(error.message, true);
  }
}

// ---------- Inicio ----------

cargarPaises();
// Cada 5 segundos vuelvo a preguntar, así la vista se da cuenta sola
// cuando el backend se cae o cuando se recupera
setInterval(cargarPaises, 5000);
