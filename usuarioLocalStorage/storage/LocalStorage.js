const getWebStorage = () => {
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  return null;
};

export async function guardarDato(clave, valor) {
  try {
    const storage = getWebStorage();
    if (!storage) throw new Error('LocalStorage no está disponible.');

    storage.setItem(clave, JSON.stringify(valor));
    return true;
  } catch (error) {
    console.error(`Error al guardar [${clave}]:`, error);
    throw error;
  }
}

export async function recuperarDato(clave) {
  try {
    const storage = getWebStorage();
    if (!storage) return null;

    const dato = storage.getItem(clave);
    return dato !== null ? JSON.parse(dato) : null;
  } catch (error) {
    console.error(`Error al recuperar [${clave}]:`, error);
    throw error;
  }
}

export async function eliminarDato(clave) {
  try {
    const storage = getWebStorage();
    if (!storage) return false;

    storage.removeItem(clave);
    return true;
  } catch (error) {
    console.error(`Error al eliminar [${clave}]:`, error);
    throw error;
  }
}
