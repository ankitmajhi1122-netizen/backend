const express = require('express');
const router = express.Router();
const {
  markAttendance,
  checkIn,
  checkOut,
  getAttendance,
  getEmployeeAttendance,
} = require('../controllers/attendanceController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, markAttendance)
  .get(protect, getAttendance);

router.post('/check-in', protect, checkIn);
router.post('/check-out', protect, checkOut);

router.route('/employee/:id')
  .get(protect, getEmployeeAttendance);

module.exports = router;
