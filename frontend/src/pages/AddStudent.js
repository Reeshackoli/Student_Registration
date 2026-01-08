// Import necessary modules
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './AddStudent.css';

function AddStudent() {
  const navigate = useNavigate();
  
  // Form state
  const [formData, setFormData] = useState({
    studentId: '',
    name: '',
    email: '',
    course: '',
    year: '',
  });

  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);

  // API base URL
  const API_URL = 'http://localhost:5000/api/students';

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Validation
    if (!formData.studentId || !formData.name || !formData.email || !formData.course || !formData.year) {
      setMessage({ text: 'Please fill in all fields', type: 'danger' });
      setLoading(false);
      return;
    }

    // Convert year to number
    const studentData = {
      ...formData,
      year: parseInt(formData.year),
    };

    try {
      await axios.post(API_URL, studentData);
      setMessage({ text: 'Student added successfully!', type: 'success' });
      
      // Reset form
      setFormData({
        studentId: '',
        name: '',
        email: '',
        course: '',
        year: '',
      });

      // Redirect to students page after 2 seconds
      setTimeout(() => {
        navigate('/students');
      }, 2000);
    } catch (error) {
      setMessage({
        text: error.response?.data?.message || 'Error adding student',
        type: 'danger',
      });
    } finally {
      setLoading(false);
    }
  };

  // Reset form
  const handleReset = () => {
    setFormData({
      studentId: '',
      name: '',
      email: '',
      course: '',
      year: '',
    });
    setMessage({ text: '', type: '' });
  };

  return (
    <div className="add-student-container">
      <div className="add-student-card">
        <div className="card-header-custom">
          <h2>➕ Add New Student</h2>
          <p>Fill in the details to register a new student</p>
        </div>

        {/* Message Alert */}
        {message.text && (
          <div className={`alert alert-${message.type}`} role="alert">
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="row">
            {/* Student ID */}
            <div className="col-md-6">
              <div className="form-group">
                <label className="form-label">
                  <span className="label-icon">🆔</span> Student ID *
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="studentId"
                  value={formData.studentId}
                  onChange={handleChange}
                  placeholder="e.g., STU001"
                  required
                />
                <small className="form-text">Must be unique</small>
              </div>
            </div>

            {/* Full Name */}
            <div className="col-md-6">
              <div className="form-group">
                <label className="form-label">
                  <span className="label-icon">👤</span> Full Name *
                </label>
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
            <div className="col-md-12">
              <div className="form-group">
                <label className="form-label">
                  <span className="label-icon">📧</span> Email Address *
                </label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g., john.doe@example.com"
                  required
                />
              </div>
            </div>

            {/* Course */}
            <div className="col-md-8">
              <div className="form-group">
                <label className="form-label">
                  <span className="label-icon">📚</span> Course *
                </label>
                <select
                  className="form-control"
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  required
                >
                  <option value="">-- Select Course --</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Information Technology">Information Technology</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Mechanical">Mechanical</option>
                  <option value="Civil">Civil</option>
                  <option value="Electrical">Electrical</option>
                  <option value="Chemical">Chemical</option>
                  <option value="Biotechnology">Biotechnology</option>
                </select>
              </div>
            </div>

            {/* Year */}
            <div className="col-md-4">
              <div className="form-group">
                <label className="form-label">
                  <span className="label-icon">📅</span> Year *
                </label>
                <select
                  className="form-control"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  required
                >
                  <option value="">-- Year --</option>
                  <option value="1">1st Year</option>
                  <option value="2">2nd Year</option>
                  <option value="3">3rd Year</option>
                  <option value="4">4th Year</option>
                </select>
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="form-actions">
            <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Adding...
                </>
              ) : (
                <>
                  <span>➕</span> Add Student
                </>
              )}
            </button>
            <button type="button" className="btn btn-secondary btn-lg" onClick={handleReset}>
              <span>🔄</span> Reset Form
            </button>
            <button
              type="button"
              className="btn btn-outline-secondary btn-lg"
              onClick={() => navigate('/students')}
            >
              <span>📋</span> View All Students
            </button>
          </div>
        </form>

        {/* Help Text */}
        <div className="help-section">
          <p className="help-text">
            <strong>Note:</strong> All fields marked with * are required. Make sure the Student ID is unique.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AddStudent;
