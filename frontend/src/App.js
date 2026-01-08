// Import necessary modules
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AddStudent from './pages/AddStudent';
import ViewStudents from './pages/ViewStudents';
import StudentDetails from './pages/StudentDetails';
import About from './pages/About';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        {/* Navigation Bar */}
        <Navbar />

        {/* Main Content Area */}
        <div className="app-container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add-student" element={<AddStudent />} />
            <Route path="/students" element={<ViewStudents />} />
            <Route path="/student/:id" element={<StudentDetails />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>

        {/* Footer */}
        <footer className="app-footer">
          <p>&copy; 2026 Student Registration System | MERN Stack Application</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
