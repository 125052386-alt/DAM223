import { getDatabase } from '../database/database';

export async function findAll() {
  const db = await getDatabase();
  const rows = await db.getAllAsync('SELECT id, nombre, edad FROM usuarios ORDER BY id DESC');
  return rows.map((row) => ({
    ...row,
    id: String(row.id),
  }));
}

export async function findById(id) {
  const db = await getDatabase();
  const row = await db.getFirstAsync(
    'SELECT id, nombre, edad FROM usuarios WHERE id = ?',
    [Number(id)]
  );

  if (!row) return null;
  return { ...row, id: String(row.id) };
}

export async function create({ nombre, edad }) {
  const db = await getDatabase();
  const result = await db.runAsync(
    'INSERT INTO usuarios (nombre, edad) VALUES (?, ?)',
    [nombre, edad]
  );

  return {
    id: String(result.lastInsertRowId),
    nombre,
    edad,
  };
}

export async function update({ id, nombre, edad }) {
  const db = await getDatabase();
  const result = await db.runAsync(
    'UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?',
    [nombre, edad, Number(id)]
  );
  return result.changes > 0;
}

export async function remove(id) {
  const db = await getDatabase();
  const result = await db.runAsync(
    'DELETE FROM usuarios WHERE id = ?',
    [Number(id)]
  );
  return result.changes > 0;
}
