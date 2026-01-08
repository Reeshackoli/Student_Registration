// Import necessary modules
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './ViewStudents.css';

function ViewStudents() {
  const navigate = useNavigate();
  
  // State management
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCourse, setFilterCourse] = useState('');
  const [filterYear, setFilterYear] = useState('');

  // API base URL
  const API_URL = 'http://localhost:5000/api/students';

  // Fetch all students when component mounts
  useEffect(() => {
    fetchStudents();
  }, []);

  // Apply filters whenever search or filter changes
  useEffect(() => {
    applyFilters();
  }, [searchTerm, filterCourse, filterYear, students]);

  // Function to fetch all students from backend
  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setStudents(response.data.students);
      setFilteredStudents(response.data.students);
    } catch (error) {
      showMessage('Error fetching students', 'danger');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Apply search and filter
  const applyFilters = () => {
    let filtered = students;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (student) =>
          student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
          student.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Course filter
    if (filterCourse) {
      filtered = filtered.filter((student) => student.course === filterCourse);
    }

    // Year filter
    if (filterYear) {
      filtered = filtered.filter((student) => student.year === parseInt(filterYear));
    }

    setFilteredStudents(filtered);
  };

  // Function to delete a student
  const deleteStudent = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        setStudents(students.filter((student) => student._id !== id));
        showMessage('Student deleted successfully!', 'success');
      } catch (error) {
        showMessage('Error deleting student', 'danger');
        console.error('Error:', error);
      }
    }
  };

  // Navigate to student details
  const viewDetails = (id) => {
    navigate(`/student/${id}`);
  };

  // Function to show messages
  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 4000);
  };

  // Clear all filters
  const clearFilters = () => {
    setSearchTerm('');
    setFilterCourse('');
    setFilterYear('');
  };

  return (
    <div className="view-students-container">
      {/* Page Header */}
      <div className="page-header">
        <h2>📋 Student Records</h2>
        <p>Manage and view all registered students</p>
      </div>

      {/* Message Alert */}
      {message.text && (
        <div className={`alert alert-${message.type}`} role="alert">
          {message.text}
        </div>
      )}

      {/* Filters and Search Section */}
      <div className="filters-section">
        <div className="row">
          {/* Search */}
          <div className="col-md-4">
            <div className="search-box">
              <input
                type="text"
                className="form-control"
                placeholder="🔍 Search by name, ID, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Course Filter */}
          <div className="col-md-3">
            <select
              className="form-control"
              value={filterCourse}
              onChange={(e) => setFilterCourse(e.target.value)}
            >
              <option value="">All Courses</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Electronics">Electronics</option>
              <option value="Mechanical">Mechanical</option>
              <option value="Civil">Civil</option>
              <option value="Electrical">Electrical</option>
            </select>
          </div>

          {/* Year Filter */}
          <div className="col-md-2">
            <select
              className="form-control"
              value={filterYear}
              onChange={(e) => setFilterYear(e.target.value)}
            >
              <option value="">All Years</option>
              <option value="1">1st Year</option>
              <option value="2">2nd Year</option>
              <option value="3">3rd Year</option>
              <option value="4">4th Year</option>
            </select>
          </div>

          {/* Actions */}
          <div className="col-md-3">
            <div className="filter-actions">
              <button className="btn btn-secondary" onClick={clearFilters}>
                Clear Filters
              </button>
              <button className="btn btn-primary" onClick={() => navigate('/add-student')}>
                ➕ Add New
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-bar">
          <span className="stat-badge">
            Total: <strong>{students.length}</strong>
          </span>
          <span className="stat-badge">
            Showing: <strong>{filteredStudents.length}</strong>
          </span>
        </div>
      </div>

      {/* Students Table */}
      <div className="students-table-section">
        {loading ? (
          <div className="loading-spinner">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p>Loading students...</p>
          </div>
        ) : filteredStudents.length === 0 ? (
          <div className="no-students">
            <div className="no-students-icon">📭</div>
            <h3>No Students Found</h3>
            <p>
              {students.length === 0
                ? 'No students registered yet. Add your first student!'
                : 'No students match your search criteria.'}
            </p>
            {students.length === 0 && (
              <button className="btn btn-primary" onClick={() => navigate('/add-student')}>
                ➕ Add First Student
              </button>
            )}
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Student ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Course</th>
                  <th>Year</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student, index) => (
                  <tr key={student._id}>
                    <td>{index + 1}</td>
                    <td>
                      <span className="student-id-badge">{student.studentId}</span>
                    </td>
                    <td>
                      <strong>{student.name}</strong>
                    </td>
                    <td>{student.email}</td>
                    <td>{student.course}</td>
                    <td>
                      <span className="year-badge">{student.year}</span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn btn-info btn-sm"
                          onClick={() => viewDetails(student._id)}
                          title="View Details"
                        >
                          👁️
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => deleteStudent(student._id, student.name)}
                          title="Delete"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ViewStudents;
