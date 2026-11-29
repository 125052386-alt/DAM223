import {
  guardarDato,
  recuperarDato,
  eliminarDato,
} from '../storage/LocalStorage';

const CLAVE_USUARIOS = 'usuarios_app';

function validarUsuario({ nombre, edad }) {
  if (!nombre || nombre.trim().length < 2) {
    throw new Error('Ingresa un usuario Valido.');
  }

  if (edad === undefined || edad === null || String(edad).trim() === '') {
    throw new Error('Ingresa una edad valida.');
  }

  const edadNumero = Number(edad);
  if (!Number.isInteger(edadNumero) || edadNumero <= 0 || edadNumero > 120) {
    throw new Error('La edad debe ser un número entero entre 1 y 120.');
  }
}

export async function obtenerUsuarios() {
  const lista = await recuperarDato(CLAVE_USUARIOS);
  return Array.isArray(lista) ? lista : [];
}

export async function obtenerUsuarioPorId(id) {
  const lista = await obtenerUsuarios();
  return lista.find((u) => u.id === String(id)) || null;
}

export async function agregarUsuario({ nombre, edad }) {
  validarUsuario({ nombre, edad });

  const usuariosActuales = await obtenerUsuarios();
  const nuevoUsuario = {
    id: Date.now().toString(),
    nombre: nombre.trim(),
    edad: Number(edad),
  };

  const nuevaLista = [...usuariosActuales, nuevoUsuario];
  await guardarDato(CLAVE_USUARIOS, nuevaLista);
  return nuevoUsuario;
}

export async function actualizarUsuario({ id, nombre, edad }) {
  if (!id) throw new Error('ID de usuario no válido.');
  validarUsuario({ nombre, edad });

  const usuariosActuales = await obtenerUsuarios();
  const nuevaLista = usuariosActuales.map((usuario) =>
    usuario.id === String(id)
      ? { ...usuario, nombre: nombre.trim(), edad: Number(edad) }
      : usuario
  );

  await guardarDato(CLAVE_USUARIOS, nuevaLista);
  return nuevaLista;
}

export async function eliminarUsuario(id) {
  const usuariosActuales = await obtenerUsuarios();
  const nuevaLista = usuariosActuales.filter((u) => u.id !== String(id));

  if (nuevaLista.length === 0) {
    await eliminarDato(CLAVE_USUARIOS);
    return [];
  }

  await guardarDato(CLAVE_USUARIOS, nuevaLista);
  return nuevaLista;
}
