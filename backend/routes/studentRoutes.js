// Import required modules
const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// @route   POST /api/students
// @desc    Add a new student
// @access  Public
router.post('/', async (req, res) => {
    try {
        const { studentId, name, email, course, year } = req.body;

        // Check if student with same ID already exists
        const existingStudent = await Student.findOne({ studentId });
        if (existingStudent) {
            return res.status(400).json({ message: 'Student ID already exists' });
        }

        // Create new student
        const student = new Student({
            studentId,
            name,
            email,
            course,
            year,
        });

        // Save to database
        const savedStudent = await student.save();
        res.status(201).json({
            message: 'Student added successfully',
            student: savedStudent,
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error adding student',
            error: error.message,
        });
    }
});

// @route   GET /api/students
// @desc    Get all students
// @access  Public
router.get('/', async (req, res) => {
    try {
        const students = await Student.find().sort({ createdAt: -1 });
        res.status(200).json({
            count: students.length,
            students,
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error fetching students',
            error: error.message,
        });
    }
});

// @route   GET /api/students/:id
// @desc    Get a student by ID
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.status(200).json(student);
    } catch (error) {
        res.status(500).json({
            message: 'Error fetching student',
            error: error.message,
        });
    }
});

// @route   PUT /api/students/:id
// @desc    Update a student
// @access  Public
router.put('/:id', async (req, res) => {
    try {
        const { studentId, name, email, course, year } = req.body;

        // Find and update student
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            { studentId, name, email, course, year },
            { new: true, runValidators: true }
        );

        if (!updatedStudent) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.status(200).json({
            message: 'Student updated successfully',
            student: updatedStudent,
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error updating student',
            error: error.message,
        });
    }
});

// @route   DELETE /api/students/:id
// @desc    Delete a student
// @access  Public
router.delete('/:id', async (req, res) => {
    try {
        const deletedStudent = await Student.findByIdAndDelete(req.params.id);

        if (!deletedStudent) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.status(200).json({
            message: 'Student deleted successfully',
            student: deletedStudent,
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error deleting student',
            error: error.message,
        });
    }
});

// Export router
module.exports = router;
