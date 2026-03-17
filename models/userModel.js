const db = require('../config/db');

const createUserTable = async () => {
  const queryText = `
    CREATE TABLE IF NOT EXISTS users (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name TEXT,
      email TEXT UNIQUE,
      password TEXT,
      role TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  try {
    await db.query(queryText);
    console.log('Users table initialized');
  } catch (error) {
    console.error('Error creating users table', error);
  }
};

const createUser = async (name, email, password, role = 'user') => {
  const queryText = `
    INSERT INTO users (name, email, password, role)
    VALUES ($1, $2, $3, $4)
    RETURNING id, name, email, role, created_at;
  `;
  const result = await db.query(queryText, [name, email, password, role]);
  return result.rows[0];
};

const findUserByEmail = async (email) => {
  const queryText = `SELECT * FROM users WHERE email = $1`;
  const result = await db.query(queryText, [email]);
  return result.rows[0];
};

const findUserById = async (id) => {
  const queryText = `SELECT id, name, email, role, created_at FROM users WHERE id = $1`;
  const result = await db.query(queryText, [id]);
  return result.rows[0];
};

module.exports = {
  createUserTable,
  createUser,
  findUserByEmail,
  findUserById
};
