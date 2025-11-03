import React, { useState } from "react";
import "./PostJob.css";

const PostJob = () => {
  const [opportunityType, setOpportunityType] = useState("job");

  return (
    <div className="post-job-page">
      <div className="post-job-container">
        <h1 className="page-title">Post Job/Internship</h1>
        <p className="subtitle">
          Hire early talent with work experience up to 3 years
        </p>

        {/* Opportunity Type */}
        <section>
          <h2>Opportunity type</h2>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="opportunityType"
                value="job"
                checked={opportunityType === "job"}
                onChange={() => setOpportunityType("job")}
              />
              Job
            </label>
            <label>
              <input
                type="radio"
                name="opportunityType"
                value="internship"
                checked={opportunityType === "internship"}
                onChange={() => setOpportunityType("internship")}
              />
              Internship
            </label>
          </div>
        </section>

        {/* Job Details */}
        <section>
          <h2>Job details</h2>
          <div className="form-group">
            <input type="text" placeholder="Job title" className="form-input" />
            <input
              type="text"
              placeholder="Company name"
              className="form-input"
            />

            {/* Skills Required with datalist */}
            <input
              list="skills"
              placeholder="Skills required"
              className="form-input"
            />
            <datalist id="skills">
              <option value="React" />
              <option value="Node.js" />
              <option value="JavaScript" />
              <option value="Python" />
              <option value="Java" />
              <option value="C++" />
              <option value="SQL" />
              <option value="MongoDB" />
              <option value="Express.js" />
              <option value="Django" />
              <option value="Machine Learning" />
              <option value="HTML" />
              <option value="CSS" />
              <option value="Angular" />
              <option value="Flutter" />
            </datalist>

            <input
              type="text"
              placeholder="Job location"
              className="form-input"
            />

            <div className="radio-group">
              <label>
                <input type="radio" name="mode" /> On-site
              </label>
              <label>
                <input type="radio" name="mode" /> Hybrid
              </label>
              <label>
                <input type="radio" name="mode" /> Remote
              </label>
            </div>

            <div className="inline-inputs">
              <input
                type="text"
                placeholder="Duration"
                className="form-input"
              />
              <input
                type="number"
                placeholder="No. of openings"
                className="form-input"
              />
            </div>

            <textarea
              placeholder="Key responsibilities"
              className="form-input textarea"
            ></textarea>
            <textarea
              placeholder="Preferred qualifications"
              className="form-input textarea"
            ></textarea>
          </div>
        </section>

        {/* Salary & perks */}
        <section>
          <h2>Salary & perks</h2>
          <div className="salary-box">
            <label>CTC (in ₹ per year)</label>
            <div className="inline-inputs">
              <input type="number" placeholder="Min" className="form-input" />
              <input type="number" placeholder="Max" className="form-input" />
            </div>

            <label>Variable pay (optional)</label>
            <div className="inline-inputs">
              <input type="number" placeholder="Min" className="form-input" />
              <input type="number" placeholder="Max" className="form-input" />
            </div>

            <label>Perks (optional)</label>
            <div className="checkbox-group">
              <label>
                <input type="checkbox" /> 5 days a week
              </label>
              <label>
                <input type="checkbox" /> Health insurance
              </label>
              <label>
                <input type="checkbox" /> Life insurance
              </label>
            </div>
          </div>
        </section>

        {/* Screening Questions */}
        <section>
          <h2>Screening Questions</h2>
          <div className="form-group">
            <input
              type="text"
              placeholder="Availability (optional)"
              className="form-input"
            />
            <input
              type="text"
              placeholder="Alternate contact number (optional)"
              className="form-input"
            />
          </div>
        </section>

        <div className="button-group">
          <button className="btn-outline">Save draft</button>
          <button className="btn-primary">Post job</button>
        </div>
      </div>
    </div>
  );
};

export default PostJob;
