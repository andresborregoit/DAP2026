// Importamos SQLite de Expo para poder usar base de datos local en el dispositivo
import * as SQLite from 'expo-sqlite';

// Abrimos (o creamos si no existe) la base de datos llamada "nutrias.db"
const db = SQLite.openDatabaseSync('nutrias.db');

// ─────────────────────────────────────────────
// INICIALIZACIÓN DE TABLAS
// Se llama una vez al arrancar la app
// ─────────────────────────────────────────────
export const initDatabase = () => {
  // Creamos la tabla de usuarios si no existe
  db.execSync(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      email TEXT NOT NULL
    );
  `);

  // Creamos la tabla de avistamientos si no existe
  db.execSync(`
    CREATE TABLE IF NOT EXISTS avistamientos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ubicacion TEXT NOT NULL,
      fecha TEXT NOT NULL,
      cantidad INTEGER NOT NULL,
      habitat TEXT NOT NULL,
      comportamiento TEXT NOT NULL,
      estado TEXT NOT NULL
    );
  `);
};

// ─────────────────────────────────────────────
// FUNCIONES DE USUARIOS
// ─────────────────────────────────────────────

// Registra un nuevo usuario en la base de datos
// Retorna true si fue exitoso, false si el usuario ya existe
export const registerUser = (username, password, email) => {
  try {
    // Insertamos el nuevo usuario
    db.runSync(
      'INSERT INTO usuarios (username, password, email) VALUES (?, ?, ?);',
      [username, password, email]
    );
    return true;
  } catch (error) {
    // Si el username ya existe (UNIQUE constraint), retornamos false
    console.log('Error al registrar usuario:', error);
    return false;
  }
};

// Busca un usuario por username y password para el login
// Retorna el objeto usuario si existe, o null si no
export const loginUser = (username, password) => {
  try {
    // Buscamos un usuario que coincida con username Y password
    const result = db.getFirstSync(
      'SELECT * FROM usuarios WHERE username = ? AND password = ?;',
      [username, password]
    );
    return result; // Retorna el usuario encontrado o null
  } catch (error) {
    console.log('Error al hacer login:', error);
    return null;
  }
};

// Busca si existe un usuario con ese email para recuperar contraseña
// Retorna el usuario si existe, o null
export const getUserByEmail = (email) => {
  try {
    const result = db.getFirstSync(
      'SELECT * FROM usuarios WHERE email = ?;',
      [email]
    );
    return result;
  } catch (error) {
    console.log('Error al buscar email:', error);
    return null;
  }
};

// ─────────────────────────────────────────────
// FUNCIONES DE AVISTAMIENTOS (CRUD)
// ─────────────────────────────────────────────

// Inserta un nuevo avistamiento en la base de datos
export const insertAvistamiento = (ubicacion, fecha, cantidad, habitat, comportamiento, estado) => {
  try {
    db.runSync(
      `INSERT INTO avistamientos 
        (ubicacion, fecha, cantidad, habitat, comportamiento, estado) 
       VALUES (?, ?, ?, ?, ?, ?);`,
      [ubicacion, fecha, cantidad, habitat, comportamiento, estado]
    );
    return true;
  } catch (error) {
    console.log('Error al insertar avistamiento:', error);
    return false;
  }
};

// Obtiene todos los avistamientos guardados
// Retorna un array de objetos
export const getAvistamientos = () => {
  try {
    const result = db.getAllSync('SELECT * FROM avistamientos ORDER BY id DESC;');
    return result; // Array con todos los avistamientos
  } catch (error) {
    console.log('Error al obtener avistamientos:', error);
    return [];
  }
};

// Actualiza un avistamiento existente por su ID
export const updateAvistamiento = (id, ubicacion, fecha, cantidad, habitat, comportamiento, estado) => {
  try {
    db.runSync(
      `UPDATE avistamientos 
       SET ubicacion = ?, fecha = ?, cantidad = ?, habitat = ?, comportamiento = ?, estado = ?
       WHERE id = ?;`,
      [ubicacion, fecha, cantidad, habitat, comportamiento, estado, id]
    );
    return true;
  } catch (error) {
    console.log('Error al actualizar avistamiento:', error);
    return false;
  }
};

// Elimina un avistamiento por su ID
export const deleteAvistamiento = (id) => {
  try {
    db.runSync('DELETE FROM avistamientos WHERE id = ?;', [id]);
    return true;
  } catch (error) {
    console.log('Error al eliminar avistamiento:', error);
    return false;
  }
};