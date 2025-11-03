import React, { useState } from "react";
import "./Register.css";

const Register = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "",
    LastName: "",
    email: "",
    contact: "",
    city: "",
    gender: "",
    languages: [],
    interests: [],
    college: "",
    startYear: "",
    endYear: "",
    degree: "",
    branch: "",
    resume: null,
    profilePhoto: null,
  });

  const languagesList = [
    "Hindi", "English", "French", "Japanese",
    "Marathi", "Kannada", "Tamil"
  ];

  const interestsList = [
    "Sales", "Data Entry", "Digital Marketing", "Web Development", "Graphic Design",
    "Marketing", "Human Resources (HR)", "General Management", "Social Media Marketing",
    "Finance", "Software Development", "Telecalling", "Market/Business Research",
    "Content Writing", "Accounts", "Project Management", "Operations", "Client Servicing",
    "Programming", "Teaching", "Data Science", "Video Making/Editing", "Interior Design",
    "Python/Django Development", "UI/UX Design", "Software Testing"
  ];

  const btechBranches = [
    "CSE", "EE", "Civil", "Mechanical", "Mining", "Biotechnology", "Aerospace", "Others"
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleGender = (gender) => {
    setFormData({ ...formData, gender });
  };

  const handleLanguageToggle = (lang) => {
    setFormData((prev) => ({
      ...prev,
      languages: prev.languages.includes(lang)
        ? prev.languages.filter((l) => l !== lang)
        : [...prev.languages, lang],
    }));
  };

  const handleInterestToggle = (interest) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleBranch = (branch) => {
    setFormData({ ...formData, branch });
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (files.length > 0) {
      setFormData({ ...formData, [name]: files[0] });
    }
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Final Form Data:", formData);
    alert("Registration Complete!");
  };

  const progress = (step / 3) * 100;

  // Generate year options dynamically (2000–2035)
  const years = Array.from({ length: 36 }, (_, i) => 2000 + i);

  return (
    <div className="register-class">
    <div className="register-container">
      {/* Progress Bar */}
      <div className="progress-bar">
        <div className="progress" style={{ width: `${progress}%` }}></div>
      </div>

      <form className="register-form" onSubmit={handleSubmit}>
        {/* STEP 1 */}
        {step === 1 && (
          <div>
            <h2>Step 1: Basic Information</h2>

            <div className="form-row">
              <div className="form-group">
                <label>First Name</label>
                <input
                  type="text"
                  name="firstName"
                  placeholder="Enter your first name"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  placeholder="Enter last name"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Contact Number</label>
              <input
                type="text"
                name="contact"
                placeholder="Enter contact number"
                value={formData.contact}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Current City</label>
              <input
                type="text"
                name="city"
                placeholder="Enter current city"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Gender</label>
              <div className="button-group">
                {["Male", "Female", "Other"].map((g) => (
                  <button
                    type="button"
                    key={g}
                    className={`gender-btn ${formData.gender === g ? "active" : ""}`}
                    onClick={() => handleGender(g)}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Languages Known</label>
              <div className="button-group">
                {languagesList.map((lang) => (
                  <button
                    type="button"
                    key={lang}
                    className={`lang-btn ${
                      formData.languages.includes(lang) ? "selected" : ""
                    }`}
                    onClick={() => handleLanguageToggle(lang)}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            <div className="step-buttons">
              <button type="button" onClick={nextStep}>
                Next →
              </button>
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div>
            <h2>Your preferences</h2>
            <p className="subtitle">
              Help us match you with the best career opportunities
            </p>

            <div className="form-group">
              <label>Area(s) of Interest</label>
              <input
                type="text"
                placeholder="Areas you want to work in or learn about"
              />
            </div>

            <div className="interests-grid">
              {interestsList.map((interest) => (
                <button
                  type="button"
                  key={interest}
                  className={`interest-btn ${
                    formData.interests.includes(interest) ? "selected" : ""
                  }`}
                  onClick={() => handleInterestToggle(interest)}
                >
                  {interest}
                </button>
              ))}
            </div>

            <div className="step-buttons">
              <button type="button" onClick={prevStep}>
                ← Back
              </button>
              <button type="button" onClick={nextStep}>
                Next →
              </button>
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div>
            <h2>Step 3: Educational Info</h2>

            <div className="form-group">
              <label>College Name</label>
              <input
                type="text"
                name="college"
                placeholder="Enter your college name"
                value={formData.college}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Year of Start</label>
                <select
                  name="startYear"
                  value={formData.startYear}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Year</option>
                  {years.map((year) => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Year of Completion</label>
                <select
                  name="endYear"
                  value={formData.endYear}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Year</option>
                  {years.map((year) => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Degree</label>
              <select
                name="degree"
                value={formData.degree}
                onChange={handleChange}
                required
              >
                <option value="">Select Degree</option>
                <option value="B.Tech">B.Tech</option>
                <option value="M.Tech">M.Tech</option>
              </select>
            </div>

            {formData.degree === "B.Tech" && (
              <div className="form-group">
                <label>Branch</label>
                <div className="button-group">
                  {btechBranches.map((branch) => (
                    <button
                      type="button"
                      key={branch}
                      className={`branch-btn ${formData.branch === branch ? "active" : ""}`}
                      onClick={() => handleBranch(branch)}
                    >
                      {branch}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="form-group">
              <label>Upload Resume (PDF)</label>
              <input
                type="file"
                name="resume"
                accept="application/pdf"
                onChange={handleFileChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Upload Profile Photo (JPG/PNG)</label>
              <input
                type="file"
                name="profilePhoto"
                accept="image/jpeg,image/png"
                onChange={handleFileChange}
                required
              />
            </div>

            <div className="step-buttons">
              <button type="button" onClick={prevStep}>
                ← Back
              </button>
              <button type="submit">Submit ✅</button>
            </div>
          </div>
        )}
      </form>
    </div>
    </div>
  );
};

export default Register;
