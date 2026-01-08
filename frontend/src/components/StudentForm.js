// Import React hooks
import React, { useState, useEffect } from 'react';

function StudentForm({ addStudent, updateStudent, editingStudent, cancelEdit }) {
  // Form state
  const [formData, setFormData] = useState({
    studentId: '',
    name: '',
    email: '',
    course: '',
    year: '',
  });

  // Populate form when editing
  useEffect(() => {
    if (editingStudent) {
      setFormData({
        studentId: editingStudent.studentId,
        name: editingStudent.name,
        email: editingStudent.email,
        course: editingStudent.course,
        year: editingStudent.year,
      });
    }
  }, [editingStudent]);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!formData.studentId || !formData.name || !formData.email || !formData.course || !formData.year) {
      alert('Please fill in all fields');
      return;
    }

    // Convert year to number
    const studentData = {
      ...formData,
      year: parseInt(formData.year),
    };

    // Add or update student
    if (editingStudent) {
      updateStudent(editingStudent._id, studentData);
    } else {
      addStudent(studentData);
    }

    // Reset form
    resetForm();
  };

  // Reset form fields
  const resetForm = () => {
    setFormData({
      studentId: '',
      name: '',
      email: '',
      course: '',
      year: '',
    });
  };

  // Handle cancel editing
  const handleCancel = () => {
    resetForm();
    cancelEdit();
  };

  return (
    <div className="form-section">
      <h2>{editingStudent ? '✏️ Edit Student' : '➕ Add New Student'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="row">
          {/* Student ID */}
          <div className="col-md-6">
            <div className="form-group">
              <label className="form-label">Student ID</label>
              <input
                type="text"
                className="form-control"
                name="studentId"
                value={formData.studentId}
                onChange={handleChange}
                placeholder="e.g., STU001"
                required
                disabled={editingStudent !== null}
              />
            </div>
          </div>

          {/* Name */}
          <div className="col-md-6">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g., John Doe"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="col-md-6">
            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g., john@example.com"
                required
              />
            </div>
          </div>

          {/* Course */}
          <div className="col-md-4">
            <div className="form-group">
              <label className="form-label">Course</label>
              <select
                className="form-control"
                name="course"
                value={formData.course}
                onChange={handleChange}
                required
              >
                <option value="">Select Course</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Information Technology">Information Technology</option>
                <option value="Electronics">Electronics</option>
                <option value="Mechanical">Mechanical</option>
                <option value="Civil">Civil</option>
                <option value="Electrical">Electrical</option>
              </select>
            </div>
          </div>

          {/* Year */}
          <div className="col-md-2">
            <div className="form-group">
              <label className="form-label">Year</label>
              <select
                className="form-control"
                name="year"
                value={formData.year}
                onChange={handleChange}
                required
              >
                <option value="">Year</option>
                <option value="1">1st</option>
                <option value="2">2nd</option>
                <option value="3">3rd</option>
                <option value="4">4th</option>
              </select>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-3">
          <button type="submit" className="btn btn-primary">
            {editingStudent ? 'Update Student' : 'Add Student'}
          </button>
          {editingStudent && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleCancel}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default StudentForm;
