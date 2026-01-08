// Import React
import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <div className="hero-section">
        <h1 className="hero-title">Welcome to Student Registration System</h1>
        <p className="hero-subtitle">
          A complete MERN Stack application for managing student records efficiently
        </p>
        <div className="hero-buttons">
          <Link to="/add-student" className="btn btn-primary btn-lg">
            ➕ Add New Student
          </Link>
          <Link to="/students" className="btn btn-outline-light btn-lg">
            📋 View All Students
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="features-section">
        <h2 className="section-title">Key Features</h2>
        <div className="row">
          <div className="col-md-3 col-sm-6">
            <div className="feature-card">
              <div className="feature-icon">➕</div>
              <h3>Add Students</h3>
              <p>Register new students with complete information including ID, name, email, course, and year</p>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="feature-card">
              <div className="feature-icon">👁️</div>
              <h3>View Records</h3>
              <p>Browse all student records in an organized table with detailed information</p>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="feature-card">
              <div className="feature-icon">✏️</div>
              <h3>Update Info</h3>
              <p>Edit and update student information easily with our intuitive form interface</p>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="feature-card">
              <div className="feature-icon">🗑️</div>
              <h3>Delete Records</h3>
              <p>Remove outdated or incorrect student records with confirmation prompts</p>
            </div>
          </div>
        </div>
      </div>

      {/* Technology Stack */}
      <div className="tech-section">
        <h2 className="section-title">Built With MERN Stack</h2>
        <div className="row">
          <div className="col-md-3 col-sm-6">
            <div className="tech-card">
              <div className="tech-icon">M</div>
              <h4>MongoDB</h4>
              <p>NoSQL Database</p>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="tech-card">
              <div className="tech-icon">E</div>
              <h4>Express.js</h4>
              <p>Web Framework</p>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="tech-card">
              <div className="tech-icon">R</div>
              <h4>React.js</h4>
              <p>Frontend Library</p>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="tech-card">
              <div className="tech-icon">N</div>
              <h4>Node.js</h4>
              <p>JavaScript Runtime</p>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="stats-section">
        <div className="row text-center">
          <div className="col-md-4">
            <div className="stat-item">
              <h2 className="stat-number">100%</h2>
              <p className="stat-label">Full-Stack</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="stat-item">
              <h2 className="stat-number">CRUD</h2>
              <p className="stat-label">Operations</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="stat-item">
              <h2 className="stat-number">RESTful</h2>
              <p className="stat-label">API Design</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
