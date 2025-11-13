// InternshipsList.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./InternshipsList.css";

const sampleJobs = [
  {
    id: 1,
    company: "Waypoint Transit (W25)",
    title: "Software Engineering Intern (Summer 2026)",
    tags: "Internship · Engineering · Full stack",
    pay: "$6K - $8K / monthly",
    location: "San Francisco, CA, US",
  },
  {
    id: 2,
    company: "SimCare (S24)",
    title: "Technical Intern (in person, summer '26)",
    tags: "Internship · Engineering · Full stack",
    pay: "$7K - $11K",
    location: "San Francisco, CA, US",
  },
  {
    id: 3,
    company: "Orchids (W25)",
    title: "Full Stack Engineer (Intern)",
    tags: "Internship · Engineering · Full stack",
    pay: "$6K - $12K / monthly",
    location: "Remote (US)",
  },
];

export default function InternshipsList(){
  const navigate = useNavigate();

  return (
    <div className="internships-root">
      <div className="internships-inner">
        <h1 className="internships-title">Open Internships at SkillCred</h1>
        <p className="internships-sub">
          Below are internships at SkillCred. If you're interested in taking a semester off or doing a co-op, almost all would be open — just let them know.
        </p>

        <div className="jobs-stack">
          {sampleJobs.map((job)=>(
            <div className="jobs-item" key={job.id}>
              <div className="jobs-left">
                <div className="company-line">
                  <strong className="company-name">{job.company}</strong>
                  <span className="dot"> • </span>
                  <span className="company-desc">We automate urban planning so cities can build cheaper and faster.</span>
                </div>

                <a className="job-title">{job.title}</a>

                <div className="job-meta">
                  <span>{job.tags}</span>
                  <span className="meta-sep"> • </span>
                  <span>{job.pay}</span>
                  <span className="meta-sep"> • </span>
                  <span>{job.location}</span>
                </div>
              </div>

              <div className="jobs-right">
                <button className="apply-btn" onClick={() => navigate("/student/interview")}>Apply</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
