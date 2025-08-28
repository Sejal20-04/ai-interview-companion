// client/src/components/ResumeHistory.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './ResumeHistory.css';
import Navbar from './Navbar';

const ResumeHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/resume/history', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setHistory(res.data);
      } catch (err) {
        console.error('Error fetching resume history:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  return (
    <>
    <Navbar />
    <div className="resume-history-container">
      <h2>🗂️ Resume Analysis History</h2>
      {loading ? (
        <p className="loading-msg">⏳ Loading...</p>
      ) : history.length === 0 ? (
        <p className="empty-msg">No resume analysis found yet. Upload one to get started!</p>
      ) : (
        history.map((item, index) => (
          <div className="resume-card" key={index}>
            <div className="resume-meta">
              <h3>{item.selectedRole}</h3>
              <span>📄 {item.fileName}</span>
              <span>🕒 {new Date(item.createdAt).toLocaleString()}</span>
            </div>

            <div className="skill-section">
              <h4>✅ Matched Skills</h4>
              <div className="skill-list">
                {item.matchedSkills.length ? (
                  item.matchedSkills.map((skill, i) => (
                    <span className="skill-tag" key={i}>{skill}</span>
                  ))
                ) : (
                  <span className="skill-tag">None</span>
                )}
              </div>
            </div>

            <div className="skill-section">
              <h4>❌ Missing Skills</h4>
              <div className="skill-list">
                {item.missingSkills.length ? (
                  item.missingSkills.map((ms, i) => (
                    <span className="skill-tag missing-skill-tag" key={i}>
                      {ms.skill} — <a href={ms.youtube} target="_blank" rel="noreferrer">📺 YouTube</a>
                    </span>
                  ))
                ) : (
                  <span className="skill-tag">None</span>
                )}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
    </>
  );
};

export default ResumeHistory;
