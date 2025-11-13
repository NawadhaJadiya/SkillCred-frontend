// src/pages/Recruiter/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

export default function RecruiterDashboard() {
  const navigate = useNavigate();
  const [company, setCompany] = useState(null);
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    // try to read recruiter info from localStorage (optional)
    const stored = localStorage.getItem("recruiter");
    if (stored) {
      try {
        setCompany(JSON.parse(stored));
      } catch {
        setCompany(null);
      }
    }

    // placeholder recent jobs; replace with API call later
    setJobs([
      { id: 1, title: "Frontend Intern", location: "Remote", posted: "2 days ago", applicants: 12 },
      { id: 2, title: "Data Engineering Intern", location: "Bengaluru, IN", posted: "1 week ago", applicants: 8 },
    ]);
  }, []);

  const handlePostJob = () => navigate("/recruiter/post-job");
  const handleViewJob = (jobId) => navigate(`/recruiter/job/${jobId}`); // page to implement later

  return (
    <div className="recruiter-dashboard-root">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Welcome{company?.name ? `, ${company.name}` : ""}</h1>
          <p className="dashboard-sub">Manage your job postings, view applicants, and track performance.</p>
        </div>

        <div className="header-actions">
          <button className="btn-secondary" onClick={() => navigate("/recruiter/profile")}>Edit Profile</button>
          <button className="btn-primary" onClick={handlePostJob}>Post Job / Internship</button>
        </div>
      </div>

      <div className="kpis">
        <div className="kpi">
          <div className="kpi-value">2</div>
          <div className="kpi-label">Active Postings</div>
        </div>
        <div className="kpi">
          <div className="kpi-value">20</div>
          <div className="kpi-label">New Applicants (30d)</div>
        </div>
        <div className="kpi">
          <div className="kpi-value">5</div>
          <div className="kpi-label">Shortlisted</div>
        </div>
        <div className="kpi">
          <div className="kpi-value">1</div>
          <div className="kpi-label">Hires</div>
        </div>
      </div>

      <section className="recent-section">
        <div className="section-head">
          <h2>Recent Job Postings</h2>
          <p className="muted">Quick view of recently posted roles. Click a job to manage applicants.</p>
        </div>

        <div className="jobs-list">
          {jobs.length === 0 ? (
            <div className="empty-card">You have no active postings. Click &ldquo;Post Job / Internship&rdquo; to create one.</div>
          ) : (
            jobs.map((job) => (
              <div className="jobs-row" key={job.id}>
                <div className="jobs-left">
                  <div className="job-title">{job.title}</div>
                  <div className="job-meta">{job.location} • Posted {job.posted}</div>
                </div>
                <div className="jobs-right">
                  <div className="applicants">{job.applicants} applicants</div>
                  <button className="btn-outline" onClick={() => handleViewJob(job.id)}>Manage</button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
