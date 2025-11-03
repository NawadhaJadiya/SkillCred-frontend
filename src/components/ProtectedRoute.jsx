import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  try {
    const token = localStorage.getItem("token");
    const isUserStr = localStorage.getItem("isUser") ?? localStorage.getItem("is_user");
    const isUser = String(isUserStr).toLowerCase() === "true" || isUserStr === "1";

    if (!token || !isUser) {
      return <Navigate to="/student/login" replace />;
    }
    return children;
  } catch {
    return <Navigate to="/student/login" replace />;
  }
}


