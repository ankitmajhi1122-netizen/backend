const { createUserTable } = require('../models/userModel');
const { createDepartmentTable } = require('../models/departmentModel');
const { createEmployeeTable } = require('../models/employeeModel');
const { createAttendanceTable } = require('../models/attendanceModel');

const initializeDatabase = async () => {
  try {
    await createUserTable();
    await createDepartmentTable();
    await createEmployeeTable();
    await createAttendanceTable();
    console.log('Database tables verified/initialized successfully');
  } catch (error) {
    console.error('Error initializing database tables:', error);
  }
};

module.exports = initializeDatabase;
