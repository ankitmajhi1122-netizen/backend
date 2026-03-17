const Department = require('../models/departmentModel');

// @desc    Create a department
// @route   POST /api/departments
// @access  Private
const createDepartment = async (req, res) => {
  const { name, description } = req.body;

  try {
    const department = await Department.createDepartment(name, description);
    res.status(201).json({
      success: true,
      data: department,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all departments
// @route   GET /api/departments
// @access  Private
const getDepartments = async (req, res) => {
  try {
    const departments = await Department.getAllDepartments();
    res.json({
      success: true,
      data: departments,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update a department
// @route   PUT /api/departments/:id
// @access  Private
const updateDepartment = async (req, res) => {
  const { name, description } = req.body;

  try {
    const department = await Department.updateDepartment(req.params.id, name, description);
    
    if (!department) {
      return res.status(404).json({ success: false, message: 'Department not found' });
    }

    res.json({
      success: true,
      data: department,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a department
// @route   DELETE /api/departments/:id
// @access  Private
const deleteDepartment = async (req, res) => {
  try {
    const department = await Department.deleteDepartment(req.params.id);

    if (!department) {
      return res.status(404).json({ success: false, message: 'Department not found' });
    }

    res.json({
      success: true,
      data: { message: 'Department removed' },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createDepartment,
  getDepartments,
  updateDepartment,
  deleteDepartment,
};
