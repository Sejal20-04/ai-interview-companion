// client/src/components/ResumeUpload.js
import React, { useState } from 'react';
import axios from 'axios';
import './ResumeUpload.css';
import Navbar from './Navbar';
const jobRoles = [
  'Frontend Developer',
  'Backend Developer',
  'Data Scientist',
  'DevOps Engineer',
  'AI/ML Engineer',
];

const ResumeUpload = () => {
  const [file, setFile] = useState(null);
  const [selectedRole, setSelectedRole] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file && !jobDescription) return alert('Please upload a resume or paste a job description');
    if (!selectedRole) return alert('Please select a job role');

    const formData = new FormData();
    if (file) formData.append('resume', file);
    formData.append('selectedRole', selectedRole);
    if (jobDescription) formData.append('jobDescription', jobDescription);

    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/resume/analyze', formData, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      setResult({ ...res.data, jobDescription });
    } catch (err) {
      console.error(err);
      setResult({ message: 'Something went wrong. Try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
     <>
    <Navbar /> {/* ✅ Top Navbar always visible */}
    <div className="resume-upload-container">
      <h2>📄 Resume Analyzer </h2>
      <form onSubmit={handleSubmit}>
        <select value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)}>
          <option value="">Select Job Role</option>
          {jobRoles.map(role => (
            <option key={role} value={role}>{role}</option>
          ))}
        </select>
        <input type="file" accept=".pdf" onChange={(e) => setFile(e.target.files[0])} />
        <textarea
          placeholder="Paste Job Description here (optional)"
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Analyzing...' : 'Upload & Analyze'}
        </button>
      </form>

      {result && (
        <div className="result-box">
          <h3>🔍 Result for {result.selectedRole}</h3>
          {result.matchPercentage != null && (
  <p>
    <strong>📊 Match Percentage:</strong>{' '}
    <span
      className={`match-badge ${
        result.matchPercentage >= 75
          ? 'high'
          : result.matchPercentage >= 50
          ? 'medium'
          : 'low'
      }`}
    >
      {result.matchPercentage}% Match
    </span>
  </p>
)}
          <p><strong>✅ Matched Skills:</strong> {result.matchedSkills?.join(', ')}</p>
          <div>
            <strong>❌ Missing Skills:</strong> 
            <ul>
              {result.missingSkills?.map((item, i) => (
                <li key={i}>
                  {item.skill} — <a href={item.youtube} target="_blank" rel="noreferrer">YouTube Tutorial</a>
                </li>
              )) || <li>None</li>}
            </ul>
          </div>
          <p>{result.message}</p>
          <button
  onClick={async () => {
    const token = localStorage.getItem('token');

    // ✅ Save the analysis to DB
    const saveRes = await axios.post('http://localhost:5000/api/resume/save', {
      selectedRole: result.selectedRole,
      matchedSkills: result.matchedSkills,
      missingSkills: result.missingSkills,
      fileName: file?.name || 'Pasted Description',
    }, {
      headers: {
        Authorization: `Bearer ${token}`,
      }
    });

    // ✅ Store data for Job Tracker
    const dataToPass = {
      title: result.selectedRole,
      jobDescription: result.jobDescription,
      resumeAnalysisId: saveRes.data.analysisId,
    };
    localStorage.setItem('preJobData', JSON.stringify(dataToPass));
    window.location.href = '/jobs';
  }}
>
  💾 Save as Job
</button>

         
        </div>
      )}
    </div>
  </>  
  );
};

export default ResumeUpload;
