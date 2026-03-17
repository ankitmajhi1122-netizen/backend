require('dotenv').config();
const express = require('express');
const cors = require('cors');
const http = require('http');
const { initSocket } = require('./socketHandler');

const app = express();
const server = http.createServer(app);

// Middleware
app.use(express.json());
app.use(cors());

// Initialize Socket.io
initSocket(server);

// Health Check
app.get('/', (req, res) => {
  res.json({ success: true, message: 'EMS Backend is running' });
});

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/departments', require('./routes/departmentRoutes'));
app.use('/api/employees', require('./routes/employeeRoutes'));
app.use('/api/attendance', require('./routes/attendanceRoutes'));

const initializeDatabase = require('./utils/initDb');

const PORT = process.env.PORT || 5000;

// Initialize Database Tables
initializeDatabase().then(() => {
  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
