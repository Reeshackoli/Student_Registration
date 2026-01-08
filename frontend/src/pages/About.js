// Import React
import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about-container">
      {/* About Header */}
      <div className="about-header">
        <h1>ℹ️ About This Application</h1>
        <p className="lead">Student Registration System - MERN Stack Project</p>
      </div>

      {/* Project Overview */}
      <div className="about-section">
        <h2 className="section-heading">📖 Project Overview</h2>
        <p>
          This is a full-stack web application built using the <strong>MERN Stack</strong> (MongoDB, Express.js, React.js, Node.js). 
          The application provides a complete solution for managing student records with Create, Read, Update, and Delete (CRUD) operations.
        </p>
        <p>
          It demonstrates modern web development practices including RESTful API design, component-based architecture, 
          state management, and responsive design principles.
        </p>
      </div>

      {/* Technology Stack */}
      <div className="about-section">
        <h2 className="section-heading">🛠️ Technology Stack</h2>
        <div className="tech-grid">
          <div className="tech-item">
            <h3>Backend Technologies</h3>
            <ul>
              <li><strong>Node.js</strong> - JavaScript runtime environment</li>
              <li><strong>Express.js</strong> - Web application framework</li>
              <li><strong>MongoDB</strong> - NoSQL database</li>
              <li><strong>Mongoose</strong> - MongoDB object modeling</li>
              <li><strong>CORS</strong> - Cross-origin resource sharing</li>
              <li><strong>dotenv</strong> - Environment configuration</li>
            </ul>
          </div>
          <div className="tech-item">
            <h3>Frontend Technologies</h3>
            <ul>
              <li><strong>React.js</strong> - UI library</li>
              <li><strong>React Router</strong> - Client-side routing</li>
              <li><strong>Axios</strong> - HTTP client</li>
              <li><strong>Bootstrap 5</strong> - CSS framework</li>
              <li><strong>React Hooks</strong> - useState, useEffect</li>
              <li><strong>Custom CSS</strong> - Modern styling</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="about-section">
        <h2 className="section-heading">✨ Key Features</h2>
        <div className="features-grid">
          <div className="feature-box">
            <div className="feature-icon">➕</div>
            <h4>Add Students</h4>
            <p>Register new students with complete information</p>
          </div>
          <div className="feature-box">
            <div className="feature-icon">📋</div>
            <h4>View Records</h4>
            <p>Browse all students in an organized table</p>
          </div>
          <div className="feature-box">
            <div className="feature-icon">🔍</div>
            <h4>Search & Filter</h4>
            <p>Find students by name, ID, course, or year</p>
          </div>
          <div className="feature-box">
            <div className="feature-icon">✏️</div>
            <h4>Update Info</h4>
            <p>Edit student details easily</p>
          </div>
          <div className="feature-box">
            <div className="feature-icon">👁️</div>
            <h4>View Details</h4>
            <p>See complete student information</p>
          </div>
          <div className="feature-box">
            <div className="feature-icon">🗑️</div>
            <h4>Delete Records</h4>
            <p>Remove students with confirmation</p>
          </div>
        </div>
      </div>

      {/* API Endpoints */}
      <div className="about-section">
        <h2 className="section-heading">🌐 RESTful API Endpoints</h2>
        <div className="api-table">
          <table className="table">
            <thead>
              <tr>
                <th>Method</th>
                <th>Endpoint</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><span className="method-post">POST</span></td>
                <td>/api/students</td>
                <td>Create a new student</td>
              </tr>
              <tr>
                <td><span className="method-get">GET</span></td>
                <td>/api/students</td>
                <td>Get all students</td>
              </tr>
              <tr>
                <td><span className="method-get">GET</span></td>
                <td>/api/students/:id</td>
                <td>Get student by ID</td>
              </tr>
              <tr>
                <td><span className="method-put">PUT</span></td>
                <td>/api/students/:id</td>
                <td>Update student</td>
              </tr>
              <tr>
                <td><span className="method-delete">DELETE</span></td>
                <td>/api/students/:id</td>
                <td>Delete student</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Database Schema */}
      <div className="about-section">
        <h2 className="section-heading">💾 Database Schema</h2>
        <div className="schema-box">
          <h4>Student Model</h4>
          <pre className="code-block">
{`{
  studentId: String (unique, required),
  name: String (required),
  email: String (required, validated),
  course: String (required),
  year: Number (1-4, required),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}`}
          </pre>
        </div>
      </div>

      {/* Learning Objectives */}
      <div className="about-section">
        <h2 className="section-heading">🎯 Learning Objectives</h2>
        <div className="objectives-grid">
          <div className="objective-item">
            <h4>Full-Stack Development</h4>
            <p>Understanding how frontend and backend work together</p>
          </div>
          <div className="objective-item">
            <h4>RESTful API Design</h4>
            <p>Creating scalable and maintainable APIs</p>
          </div>
          <div className="objective-item">
            <h4>Database Operations</h4>
            <p>MongoDB CRUD operations with Mongoose</p>
          </div>
          <div className="objective-item">
            <h4>React Components</h4>
            <p>Building reusable UI components</p>
          </div>
          <div className="objective-item">
            <h4>State Management</h4>
            <p>Using React Hooks for state handling</p>
          </div>
          <div className="objective-item">
            <h4>Routing</h4>
            <p>Client-side navigation with React Router</p>
          </div>
        </div>
      </div>

      {/* Use Cases */}
      <div className="about-section">
        <h2 className="section-heading">📚 Ideal For</h2>
        <ul className="use-cases-list">
          <li>✅ College lab assignments and mini-projects</li>
          <li>✅ Learning MERN stack development</li>
          <li>✅ Web development course projects</li>
          <li>✅ Portfolio projects for beginners</li>
          <li>✅ Understanding full-stack architecture</li>
          <li>✅ Academic submissions and presentations</li>
        </ul>
      </div>

      {/* Footer */}
      <div className="about-footer">
        <p>
          <strong>Version:</strong> 1.0.0 &nbsp;|&nbsp; 
          <strong>License:</strong> Open Source &nbsp;|&nbsp; 
          <strong>Year:</strong> 2026
        </p>
        <p className="footer-note">
          Built with ❤️ for learning and education purposes
        </p>
      </div>
    </div>
  );
}

export default About;
