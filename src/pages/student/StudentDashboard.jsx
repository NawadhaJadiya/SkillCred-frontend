// StudentDashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./StudentDashboard.css";

export default function StudentDashboard(){
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [profileCompleteness, setProfileCompleteness] = useState(0);

  useEffect(()=>{
    const stored = localStorage.getItem("user");
    if(stored){
      try{ setUser(JSON.parse(stored)); }catch{ setUser(null); }
    }

    const profile = JSON.parse(localStorage.getItem("profile") || "{}");
    let score = 0;
    if(profile.name) score += 20;
    if(profile.email) score += 20;
    if(profile.phone) score += 10;
    if(Array.isArray(profile.skills) && profile.skills.length>0) score += 25;
    if(profile.resume) score += 25;
    setProfileCompleteness(Math.min(100, score));
  },[]);

  return (
    <div className="student-dashboard-root">
      <div className="dashboard-hero">
        <div className="hero-left">
          <h1>Hello{user?.name ? `, ${user.name.split(" ")[0]}` : ""} 👋</h1>
          <p className="muted">Welcome back — keep your profile up to date and take skill tests to get verified and matched to opportunities.</p>

          <div className="cta-row">
            <button className="btn-primary" onClick={() => navigate("/student/interview")}>Take Skill Test</button>
            <button className="btn-outline" onClick={() => navigate("/student/internships")}>View Internships</button>
            <button className="btn-outline" onClick={() => navigate("/student/profile")}>Update Profile</button>
          </div>
        </div>

        <div className="hero-right">
          <div className="profile-card">
            <div className="profile-header">
              <div className="avatar-placeholder">{user?.name ? user.name.charAt(0).toUpperCase() : "S"}</div>
              <div>
                <div className="profile-name">{user?.name || "Student"}</div>
                <div className="profile-email">{user?.email || "—"}</div>
              </div>
            </div>

            <div className="progress-section">
              <div className="progress-label">Profile completeness</div>
              <div className="progress-bar">
                <div className="progress-fill" style={{width: `${profileCompleteness}%`}} />
              </div>
              <div className="progress-percent">{profileCompleteness}%</div>
            </div>

            <div className="small-actions">
              <button className="link-btn" onClick={() => navigate("/student/tests")}>View Test History</button>
              <button className="link-btn" onClick={() => navigate("/student/profile")}>Edit Profile</button>
            </div>
          </div>
        </div>
      </div>

      <section className="recommend-section">
        <h2>Recommended Internships</h2>
        <p className="muted">These are placeholder cards — connect them to your jobs API later.</p>

        <div className="jobs-grid">
          <div className="job-card">
            <h3>Frontend Intern — ABC Corp</h3>
            <p>Skills: React, HTML, CSS</p>
            <div className="job-actions">
              <button className="btn-primary" onClick={() => navigate("/student/interview")}>Apply</button>
              <button className="btn-outline" onClick={() => alert("Open job details (to be implemented)")}>Details</button>
            </div>
          </div>

          <div className="job-card">
            <h3>Data Science Intern — XYZ Inc</h3>
            <p>Skills: Python, Pandas, ML</p>
            <div className="job-actions">
              <button className="btn-primary" onClick={() => navigate("/student/interview")}>Apply</button>
              <button className="btn-outline" onClick={() => alert("Open job details (to be implemented)")}>Details</button>
            </div>
          </div>

          <div className="job-card">
            <h3>Backend Intern — Acme</h3>
            <p>Skills: Node.js, Express, SQL</p>
            <div className="job-actions">
              <button className="btn-primary" onClick={() => navigate("/student/interview")}>Apply</button>
              <button className="btn-outline" onClick={() => alert("Open job details (to be implemented)")}>Details</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
