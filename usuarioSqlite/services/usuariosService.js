import {
  findAll,
  findById,
  create,
  update,
  remove,
} from '../repositories/usuariosRepository';

function validarUsuario({ nombre, edad }) {
  if (!nombre || nombre.trim().length < 2) {
    throw new Error('Ingresa un nombre válido (mínimo 2 caracteres).');
  }

  if (edad === undefined || edad === null || String(edad).trim() === '') {
    throw new Error('Ingresa una edad válida.');
  }

  const edadNumero = Number(edad);
  if (!Number.isInteger(edadNumero) || edadNumero <= 0 || edadNumero > 120) {
    throw new Error('La edad debe ser un número entero entre 1 y 120.');
  }
}

export async function obtenerUsuarios() {
  return await findAll();
}

export async function obtenerUsuarioPorId(id) {
  if (!id) throw new Error('ID de usuario no proporcionado.');
  return await findById(id);
}

export async function agregarUsuario({ nombre, edad }) {
  validarUsuario({ nombre, edad });
  return await create({
    nombre: nombre.trim(),
    edad: Number(edad),
  });
}

export async function actualizarUsuario({ id, nombre, edad }) {
  if (!id) throw new Error('ID de usuario no válido.');
  validarUsuario({ nombre, edad });

  return await update({
    id,
    nombre: nombre.trim(),
    edad: Number(edad),
  });
}

export async function eliminarUsuario(id) {
  if (!id) throw new Error('ID de usuario no válido.');
  return await remove(id);
}
