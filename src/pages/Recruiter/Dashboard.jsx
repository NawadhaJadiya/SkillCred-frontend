// src/pages/recruiter/Dashboard.jsx
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

export default function RecruiterDashboard() {
  const navigate = useNavigate();

  const handlePostJob = () => {
    navigate("/recruiter/post-job");
  };

  return (
    <div className="recruiter-dashboard">
      <div className="dashboard-card">
        <h2 className="dashboard-title">Recruiter Dashboard</h2>
        <p className="dashboard-text">
          Welcome! From here you can manage your job postings and track applicants.
        </p>

        <button onClick={handlePostJob} className="post-job-btn">
          Post Job / Internship
        </button>
      </div>
    </div>
  );
}
