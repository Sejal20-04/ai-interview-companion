// client/src/pages/Dashboard.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <h2>🎯 Career Companion Dashboard</h2>
      <p>Welcome! Choose an action below:</p>

      <div className="dashboard-actions">
        <button onClick={() => navigate('/resume')}>📄 Resume Analyzer</button>
        <button onClick={() => navigate('/jobs')}>📌 Job Tracker</button>
        <button onClick={() => navigate('/resume-history')}>🕒 Analysis History</button>
        <button onClick={handleLogout} className="logout-button">🚪 Logout</button>
      </div>
    </div>
  );
};

export default Dashboard;
