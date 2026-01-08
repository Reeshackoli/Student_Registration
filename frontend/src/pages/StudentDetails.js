// Import necessary modules
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './StudentDetails.css';

function StudentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  // State management
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [formData, setFormData] = useState({
    studentId: '',
    name: '',
    email: '',
    course: '',
    year: '',
  });

  // API base URL
  const API_URL = 'http://localhost:5000/api/students';

  // Fetch student details
  useEffect(() => {
    fetchStudent();
  }, [id]);

  const fetchStudent = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/${id}`);
      setStudent(response.data);
      setFormData({
        studentId: response.data.studentId,
        name: response.data.name,
        email: response.data.email,
        course: response.data.course,
        year: response.data.year,
      });
    } catch (error) {
      showMessage('Error fetching student details', 'danger');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Update student
  const handleUpdate = async (e) => {
    e.preventDefault();

    const studentData = {
      ...formData,
      year: parseInt(formData.year),
    };

    try {
      const response = await axios.put(`${API_URL}/${id}`, studentData);
      setStudent(response.data.student);
      setEditing(false);
      showMessage('Student updated successfully!', 'success');
    } catch (error) {
      showMessage(
        error.response?.data?.message || 'Error updating student',
        'danger'
      );
    }
  };

  // Delete student
  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete ${student.name}?`)) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        showMessage('Student deleted successfully!', 'success');
        setTimeout(() => {
          navigate('/students');
        }, 1500);
      } catch (error) {
        showMessage('Error deleting student', 'danger');
      }
    }
  };

  // Show message
  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 4000);
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditing(false);
    if (student) {
      setFormData({
        studentId: student.studentId,
        name: student.name,
        email: student.email,
        course: student.course,
        year: student.year,
      });
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p>Loading student details...</p>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="error-container">
        <h3>Student not found</h3>
        <button className="btn btn-primary" onClick={() => navigate('/students')}>
          Back to Students
        </button>
      </div>
    );
  }

  return (
    <div className="student-details-container">
      {/* Message Alert */}
      {message.text && (
        <div className={`alert alert-${message.type}`} role="alert">
          {message.text}
        </div>
      )}

      {/* Student Details Card */}
      <div className="details-card">
        <div className="card-header-section">
          <div className="header-left">
            <h2>👤 Student Details</h2>
            <p className="text-muted">Complete information about the student</p>
          </div>
          <div className="header-right">
            <button className="btn btn-outline-secondary" onClick={() => navigate('/students')}>
              ← Back to List
            </button>
          </div>
        </div>

        {!editing ? (
          // View Mode
          <div className="details-view">
            <div className="row">
              <div className="col-md-6">
                <div className="detail-item">
                  <label>Student ID</label>
                  <div className="detail-value">
                    <span className="id-badge">{student.studentId}</span>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="detail-item">
                  <label>Full Name</label>
                  <div className="detail-value">{student.name}</div>
                </div>
              </div>

              <div className="col-md-12">
                <div className="detail-item">
                  <label>Email Address</label>
                  <div className="detail-value">
                    <a href={`mailto:${student.email}`}>{student.email}</a>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="detail-item">
                  <label>Course</label>
                  <div className="detail-value">{student.course}</div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="detail-item">
                  <label>Year</label>
                  <div className="detail-value">
                    <span className="year-badge">{student.year}</span>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="detail-item">
                  <label>Created At</label>
                  <div className="detail-value">
                    {new Date(student.createdAt).toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="detail-item">
                  <label>Last Updated</label>
                  <div className="detail-value">
                    {new Date(student.updatedAt).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="action-section">
              <button className="btn btn-warning btn-lg" onClick={() => setEditing(true)}>
                ✏️ Edit Student
              </button>
              <button className="btn btn-danger btn-lg" onClick={handleDelete}>
                🗑️ Delete Student
              </button>
            </div>
          </div>
        ) : (
          // Edit Mode
          <div className="details-edit">
            <form onSubmit={handleUpdate}>
              <div className="row">
                <div className="col-md-6">
                  <div className="form-group">
                    <label>Student ID</label>
                    <input
                      type="text"
                      className="form-control"
                      name="studentId"
                      value={formData.studentId}
                      onChange={handleChange}
                      disabled
                    />
                    <small className="form-text">Cannot be changed</small>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="col-md-12">
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="col-md-8">
                  <div className="form-group">
                    <label>Course *</label>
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

                <div className="col-md-4">
                  <div className="form-group">
                    <label>Year *</label>
                    <select
                      className="form-control"
                      name="year"
                      value={formData.year}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Year</option>
                      <option value="1">1st Year</option>
                      <option value="2">2nd Year</option>
                      <option value="3">3rd Year</option>
                      <option value="4">4th Year</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Form Actions */}
              <div className="action-section">
                <button type="submit" className="btn btn-success btn-lg">
                  ✓ Save Changes
                </button>
                <button type="button" className="btn btn-secondary btn-lg" onClick={cancelEdit}>
                  ✕ Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default StudentDetails;
