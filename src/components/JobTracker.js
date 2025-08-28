import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './JobTracker.css';
import Navbar from './Navbar';
const JobTracker = () => {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({
    title: '',
    company: '',
    deadline: '',
    status: 'Applied',
    resumeAnalysisId: '',
    jobDescription: ''
  });
  const [resumeOptions, setResumeOptions] = useState([]);
  const [expandedCompany, setExpandedCompany] = useState(null);

  useEffect(() => {
    fetchJobs();
    fetchResumeHistory();
  }, []);

  const fetchJobs = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/jobs', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setJobs(res.data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
  };

  const fetchResumeHistory = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/resume/history', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setResumeOptions(res.data);
    } catch (error) {
      console.error('Error fetching resume history:', error);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        'http://localhost:5000/api/jobs',
        {
          ...form,
          resumeAnalysis: form.resumeAnalysisId || null,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setJobs([...jobs, res.data]);
      setForm({ title: '', company: '', deadline: '', status: 'Applied', resumeAnalysisId: '' });
    } catch (error) {
      console.error('Error adding job:', error);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.patch(
        `http://localhost:5000/api/jobs/${id}`,
        { status: newStatus },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setJobs(jobs.map((job) => (job._id === id ? res.data : job)));
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const toggleCompanyDetails = (id) => {
    setExpandedCompany(expandedCompany === id ? null : id);
  };

  const getDaysLeft = (deadline) => {
    const today = new Date();
    const due = new Date(deadline);
    const diff = Math.ceil((due - today) / (1000 * 60 * 60 * 24));
    return diff;
  };

  const getDeadlineBadge = (deadline) => {
    const daysLeft = getDaysLeft(deadline);
    if (daysLeft < 0) return null;
    if (daysLeft === 0) return <span className="badge today">Deadline Today!</span>;
    if (daysLeft === 1) return <span className="badge red">1 day left</span>;
    if (daysLeft === 2) return <span className="badge orange">2 days left</span>;
    if (daysLeft === 3) return <span className="badge yellow">3 days left</span>;
    return null;
  };

  return (
     <>
    <Navbar />
    <div className="job-tracker-container">
      <h2>📌 Job Tracker</h2>
      <form onSubmit={handleSubmit} className="job-form">
        <input type="text" name="title" placeholder="Job Title" value={form.title} onChange={handleChange} required />
        <input type="text" name="company" placeholder="Company" value={form.company} onChange={handleChange} required />
        <input type="date" name="deadline" value={form.deadline} onChange={handleChange} required />
        <select name="status" value={form.status} onChange={handleChange}>
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>
        <textarea
          name="jobDescription"
          placeholder="Paste Job Description here..."
          value={form.jobDescription}
          onChange={handleChange}
        />
        <select name="resumeAnalysisId" value={form.resumeAnalysisId} onChange={handleChange}>
          <option value="">🔍 Link Resume Analysis (optional)</option>
          {resumeOptions.map((item) => (
            <option key={item._id} value={item._id}>
              {item.selectedRole} — {new Date(item.createdAt).toLocaleDateString()}
            </option>
          ))}
        </select>
        <button type="submit">Add Job</button>
      </form>

      <div className="job-list">
        {jobs.map((job) => (
          <div className="job-card" key={job._id}>
            <h3>{job.title}</h3>
            <p><strong>Company:</strong> {job.company}</p>
            <p><strong>Deadline:</strong> {new Date(job.deadline).toLocaleDateString()}</p>
            {getDeadlineBadge(job.deadline)}
            <select
              value={job.status}
              onChange={(e) => handleStatusChange(job._id, e.target.value)}
              className={`status ${job.status.toLowerCase()}`}
            >
              <option>Applied</option>
              <option>Interview</option>
              <option>Offer</option>
              <option>Rejected</option>
            </select>
             {job.matchPercentage != null && (
              <span
                className={`match-badge ${
                  job.matchPercentage >= 75
                    ? 'high'
                    : job.matchPercentage >= 50
                    ? 'medium'
                    : 'low'
                }`}
              >
                {job.matchPercentage}% Match
              </span>
            )}

            {job.resumeAnalysis && (
              <div className="resume-link">
                <p><strong>Linked Resume:</strong> {job.resumeAnalysis.selectedRole} ({new Date(job.resumeAnalysis.createdAt).toLocaleDateString()})</p>
                <p><strong>✅ Matched Skills:</strong> 
                  {job.resumeAnalysis?.matchedSkills?.length > 0
                    ? job.resumeAnalysis.matchedSkills.join(', ')
                    : 'None'}
                </p>
                <p><strong>❌ Missing Skills:</strong></p>
                <ul>
                  {job.resumeAnalysis?.missingSkills?.length > 0 ? (
                    job.resumeAnalysis.missingSkills.map((ms, i) => (
                      <li key={i}>
                        {ms.skill} — <a href={ms.youtube} target="_blank" rel="noreferrer">YouTube</a>
                      </li>
                    ))
                  ) : (
                    <li>None</li>
                  )}
                </ul>
              </div>
            )}

            {job.companyInfo && (
              <div className="company-info-toggle">
                <button onClick={() => toggleCompanyDetails(job._id)} className="view-company-btn">
                  {expandedCompany === job._id ? 'Hide' : 'View'} Company Details
                </button>
                {expandedCompany === job._id && (
                  <div className="company-info">
                    {job.companyInfo.employerLogo && (
                      <img src={job.companyInfo.employerLogo} alt="Company Logo" className="company-logo" />
                    )}
                    {job.companyInfo.jobTitle && <p><strong>Job Title:</strong> {job.companyInfo.jobTitle}</p>}
                    {job.companyInfo.city && <p><strong>Location:</strong> {job.companyInfo.city}, {job.companyInfo.country}</p>}
                    {job.companyInfo.estimatedSalary && <p><strong>Salary:</strong> 💰 {job.companyInfo.estimatedSalary}</p>}
                    {job.companyInfo.description && <p><strong>Description:</strong> {job.companyInfo.description}</p>}
                    {job.companyInfo.employerWebsite && (
                      <p><strong>Website:</strong> <a href={job.companyInfo.employerWebsite} target="_blank" rel="noreferrer">{job.companyInfo.employerWebsite}</a></p>
                    )}
                    {job.companyInfo.jobApplyLink && (
                      <p><strong>Apply Link:</strong> <a href={job.companyInfo.jobApplyLink} target="_blank" rel="noreferrer">Apply Now</a></p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
    </>
  );
};

export default JobTracker;

