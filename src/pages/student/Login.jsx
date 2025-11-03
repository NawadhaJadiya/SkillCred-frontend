import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Dialog from "../../components/Dialog/Dialog";
import "./Login.css";

export default function StudentLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dialogState, setDialogState] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "info",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const showDialog = (title, message, type = "info") => {
    setDialogState({
      isOpen: true,
      title,
      message,
      type,
    });
  };

  const closeDialog = () => {
    setDialogState({
      isOpen: false,
      title: "",
      message: "",
      type: "info",
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;
    setIsSubmitting(true);

    if (!email || !password) {
      showDialog("Validation Error", "Please enter both email and password.", "error");
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await axios.post("http://127.0.0.1:8000/users/login", {
        email,
        password,
      });

      // Assuming response model: { access_token, is_user, email, user }
      localStorage.setItem("token", res.data.access_token);
      localStorage.setItem("isUser", res.data.is_user);
      localStorage.setItem("email", res.data.email);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      showDialog("Login Successful", "Welcome back! Redirecting to your dashboard...", "success");

      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (err) {
      const errorMessage =
        err.response?.data?.detail ||
        err.response?.data?.message ||
        err.message ||
        "An unexpected error occurred.";

      showDialog("Login Failed", errorMessage, "error");
      console.error("❌ Login Error:", err.response?.data || err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Dialog
        isOpen={dialogState.isOpen}
        onClose={closeDialog}
        title={dialogState.title}
        message={dialogState.message}
        type={dialogState.type}
      />

      <div className="login-container">
        <div className="login-card">
          <h2>Student Login</h2>
          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
