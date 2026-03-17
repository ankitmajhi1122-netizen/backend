const db = require('../config/db');

const createEmployeeTable = async () => {
  const queryText = `
    CREATE TABLE IF NOT EXISTS employees (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name TEXT,
      email TEXT,
      phone TEXT,
      department_id UUID,
      position TEXT,
      salary NUMERIC,
      hire_date DATE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  try {
    await db.query(queryText);
    console.log('Employees table initialized');
  } catch (error) {
    console.error('Error creating employees table', error);
  }
};

const createEmployee = async (employeeData) => {
  const { name, email, phone, department_id, position, salary, hire_date } = employeeData;
  const queryText = `
    INSERT INTO employees (name, email, phone, department_id, position, salary, hire_date)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING *;
  `;
  const result = await db.query(queryText, [name, email, phone, department_id, position, salary, hire_date]);
  return result.rows[0];
};

const getAllEmployees = async () => {
  const queryText = `
    SELECT e.*, d.name as department_name 
    FROM employees e
    LEFT JOIN departments d ON e.department_id = d.id
    ORDER BY e.created_at DESC;
  `;
  const result = await db.query(queryText);
  return result.rows;
};

const getEmployeeById = async (id) => {
  const queryText = `
    SELECT e.*, d.name as department_name 
    FROM employees e
    LEFT JOIN departments d ON e.department_id = d.id
    WHERE e.id = $1;
  `;
  const result = await db.query(queryText, [id]);
  return result.rows[0];
};

const updateEmployee = async (id, employeeData) => {
  const { name, email, phone, department_id, position, salary, hire_date } = employeeData;
  const queryText = `
    UPDATE employees 
    SET name = $1, email = $2, phone = $3, department_id = $4, position = $5, salary = $6, hire_date = $7
    WHERE id = $8 
    RETURNING *;
  `;
  const result = await db.query(queryText, [name, email, phone, department_id, position, salary, hire_date, id]);
  return result.rows[0];
};

const deleteEmployee = async (id) => {
  const queryText = `DELETE FROM employees WHERE id = $1 RETURNING *`;
  const result = await db.query(queryText, [id]);
  return result.rows[0];
};

module.exports = {
  createEmployeeTable,
  createEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
};
