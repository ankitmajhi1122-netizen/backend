const Attendance = require('../models/attendanceModel');
const { emitAttendanceUpdate } = require('../socketHandler');

// @desc    Mark attendance (Status-based)
// @route   POST /api/attendance
// @access  Private
const markAttendance = async (req, res) => {
  const { employee_id, date, status } = req.body;

  try {
    const attendance = await Attendance.markAttendance(employee_id, date, status);
    
    // Notify admins of the update
    emitAttendanceUpdate({
      type: 'STATUS_UPDATE',
      employee_id,
      status,
      date
    });

    res.status(201).json({
      success: true,
      data: attendance,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Check-in
// @route   POST /api/attendance/check-in
// @access  Private
const checkIn = async (req, res) => {
  const { employee_id, date } = req.body;
  try {
    const attendance = await Attendance.markCheckIn(employee_id, date);
    
    emitAttendanceUpdate({
      type: 'CHECK_IN',
      employee_id,
      employee_name: attendance.employee_name,
      check_in_time: attendance.check_in_time,
      date
    });

    res.status(201).json({ success: true, data: attendance });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Check-out
// @route   POST /api/attendance/check-out
// @access  Private
const checkOut = async (req, res) => {
  const { employee_id, date } = req.body;
  try {
    const attendance = await Attendance.markCheckOut(employee_id, date);
    
    emitAttendanceUpdate({
      type: 'CHECK_OUT',
      employee_id,
      employee_name: attendance.employee_name,
      check_out_time: attendance.check_out_time,
      date
    });

    res.json({ success: true, data: attendance });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all attendance records
// @route   GET /api/attendance
// @access  Private
const getAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.getAllAttendance();
    res.json({
      success: true,
      data: attendance,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get attendance for specific employee
// @route   GET /api/attendance/employee/:id
// @access  Private
const getEmployeeAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.getAttendanceByEmployeeId(req.params.id);
    
    res.json({
      success: true,
      data: attendance,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  markAttendance,
  checkIn,
  checkOut,
  getAttendance,
  getEmployeeAttendance,
};
