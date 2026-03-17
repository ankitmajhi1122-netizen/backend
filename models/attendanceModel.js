const db = require('../config/db');

const createAttendanceTable = async () => {
  const queryText = `
    CREATE TABLE IF NOT EXISTS attendance (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      employee_id UUID NOT NULL,
      date DATE NOT NULL,
      status TEXT,
      check_in_time TIMESTAMP,
      check_out_time TIMESTAMP,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  try {
    await db.query(queryText);
    console.log('Attendance table initialized');
  } catch (error) {
    console.error('Error creating attendance table', error);
  }
};

const markAttendance = async (employee_id, date, status) => {
  const queryText = `
    INSERT INTO attendance (employee_id, date, status)
    VALUES ($1, $2, $3)
    RETURNING *;
  `;
  const result = await db.query(queryText, [employee_id, date, status]);
  return result.rows[0];
};

const markCheckIn = async (employee_id, date) => {
  const queryText = `
    INSERT INTO attendance (employee_id, date, status, check_in_time)
    VALUES ($1, $2, 'Present', CURRENT_TIMESTAMP)
    RETURNING *;
  `;
  const result = await db.query(queryText, [employee_id, date]);
  return result.rows[0];
};

const markCheckOut = async (employee_id, date) => {
  const queryText = `
    UPDATE attendance 
    SET check_out_time = CURRENT_TIMESTAMP 
    WHERE employee_id = $1 AND date = $2
    RETURNING *;
  `;
  const result = await db.query(queryText, [employee_id, date]);
  return result.rows[0];
};

const getAllAttendance = async () => {
  const queryText = `
    SELECT a.*, e.name as employee_name
    FROM attendance a
    JOIN employees e ON a.employee_id = e.id
    ORDER BY a.date DESC, a.check_in_time DESC;
  `;
  const result = await db.query(queryText);
  return result.rows;
};

const getAttendanceByEmployeeId = async (employee_id) => {
  const queryText = `
    SELECT a.*, e.name as employee_name
    FROM attendance a
    JOIN employees e ON a.employee_id = e.id
    WHERE a.employee_id = $1
    ORDER BY a.date DESC, a.check_in_time DESC;
  `;
  const result = await db.query(queryText, [employee_id]);
  return result.rows;
};

module.exports = {
  createAttendanceTable,
  markAttendance,
  markCheckIn,
  markCheckOut,
  getAllAttendance,
  getAttendanceByEmployeeId,
};
