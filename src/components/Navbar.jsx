// components/Navbar.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      {/* Left section */}
      <div className="navbar-left">
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
        <div 
          className="navbar-brand" 
          onClick={() => navigate("/")}
        >
          SkillCred
        </div>
      </div>

      {/* Right-side buttons */}
      <div className="navbar-buttons">
        <button onClick={() => navigate("/student/login")} className="btn-blue">
          Student Login
        </button>
        <button onClick={() => navigate("/student/register")} className="btn-orange">
          Student Register
        </button>
        <button onClick={() => navigate("/recruiter/login")} className="btn-green">
          Recruiter Login
        </button>
        <button onClick={() => navigate("/user/interview")} className="btn-green">
          Take Interview
        </button>
      </div>

      {/* Dropdown menu */}
      {menuOpen && (
        <div className="dropdown-menu">
          <button onClick={() => navigate("/")}>Home</button>
          <button onClick={() => navigate("/student/login")}>Student Login</button>
          <button onClick={() => navigate("/student/register")}>Student Register</button>
          <button onClick={() => navigate("/recruiter/login")}>Recruiter Login</button>
          <button onClick={() => navigate("/user/interview")}>Take Interview</button>
        </div>
      )}
    </nav>
  );
}

