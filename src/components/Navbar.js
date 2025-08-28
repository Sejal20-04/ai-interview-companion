// client/src/components/Navbar.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <h2 onClick={() => navigate('/dashboard')}>CareerCompanion</h2>
      <div className="nav-links">
        <button onClick={() => navigate('/dashboard')}>Dashboard</button>
        <button onClick={() => navigate('/resume')}>Resume Analyzer</button>
        <button onClick={() => navigate('/jobs')}>Job Tracker</button>
        <button onClick={() => navigate('/resume-history')}>History</button>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;
