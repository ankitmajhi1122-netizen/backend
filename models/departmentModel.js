const db = require('../config/db');

const createDepartmentTable = async () => {
  const queryText = `
    CREATE TABLE IF NOT EXISTS departments (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name TEXT,
      description TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  try {
    await db.query(queryText);
    console.log('Departments table initialized');
  } catch (error) {
    console.error('Error creating departments table', error);
  }
};

const createDepartment = async (name, description) => {
  const queryText = `
    INSERT INTO departments (name, description)
    VALUES ($1, $2)
    RETURNING *;
  `;
  const result = await db.query(queryText, [name, description]);
  return result.rows[0];
};

const getAllDepartments = async () => {
  const queryText = `SELECT * FROM departments ORDER BY created_at DESC`;
  const result = await db.query(queryText);
  return result.rows;
};

const updateDepartment = async (id, name, description) => {
  const queryText = `
    UPDATE departments 
    SET name = $1, description = $2 
    WHERE id = $3 
    RETURNING *;
  `;
  const result = await db.query(queryText, [name, description, id]);
  return result.rows[0];
};

const deleteDepartment = async (id) => {
  const queryText = `DELETE FROM departments WHERE id = $1 RETURNING *`;
  const result = await db.query(queryText, [id]);
  return result.rows[0];
};

module.exports = {
  createDepartmentTable,
  createDepartment,
  getAllDepartments,
  updateDepartment,
  deleteDepartment,
};
