// pages/recruiter/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css"; // you can reuse the student login CSS if you like

export default function RecruiterLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
  e.preventDefault();

  console.log("Recruiter login:", email, password);

  // ✅ Simulated successful login
  navigate("/recruiter/dashboard");
};


  const handleRegister = () => {
    navigate("/recruiter/register"); // we'll make this page later
  };

  return (
    <div className="recruiter-login-container">
      <div className="login-card">
        <h2 className="login-title">Recruiter Login</h2>
        <form onSubmit={handleLogin} className="login-form">
          <input
            type="text"
            placeholder="Email or Company Name"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="login-input"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="login-input"
          />
          <button type="submit" className="login-button">
            Login
          </button>
        </form>

        <div className="register-section">
          <p>New user?</p>
          <button onClick={handleRegister} className="register-button">
            Register
          </button>
        </div>
      </div>
    </div>
  );
}
