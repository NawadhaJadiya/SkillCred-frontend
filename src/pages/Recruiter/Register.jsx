// src/pages/recruiter/Register.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";

export default function RecruiterRegister() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    location: "",
    description: "",
    website: "",
    linkedin: "",
    companySize: "",
    founder: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validatePassword = (password) => {
    const pattern =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return pattern.test(password);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!validatePassword(formData.password)) {
      newErrors.password =
        "Password must be at least 8 characters long, include uppercase, lowercase, number, and special character.";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    console.log("Recruiter Registered:", formData);
    alert("Registration successful! (API integration pending)");
    navigate("/recruiter/login");
  };

  return (
    <div className="recruiter-register-container">
      <div className="register-card">
        <h2 className="register-title">Recruiter Registration</h2>
        <form onSubmit={handleSubmit} className="register-form">
          {/* Basic Details */}
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          {/* Passwords */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          {errors.password && (
            <p className="error-message">{errors.password}</p>
          )}

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
          {errors.confirmPassword && (
            <p className="error-message">{errors.confirmPassword}</p>
          )}

          {/* Contact Info */}
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            required
          />

          {/* Company Info */}
          <textarea
            name="description"
            placeholder="Company Description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
          />
          <input
            type="url"
            name="website"
            placeholder="Company Website Link"
            value={formData.website}
            onChange={handleChange}
          />
          <input
            type="url"
            name="linkedin"
            placeholder="LinkedIn Profile / Company Page"
            value={formData.linkedin}
            onChange={handleChange}
          />
          <input
            type="text"
            name="companySize"
            placeholder="Company Size (e.g. 50-100 employees)"
            value={formData.companySize}
            onChange={handleChange}
          />
          <input
            type="text"
            name="founder"
            placeholder="Founder Name"
            value={formData.founder}
            onChange={handleChange}
          />

          <button type="submit" className="register-btn">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

