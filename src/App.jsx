import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Home from "./pages/student/Home.jsx";
import StudentLogin from "./pages/student/Login.jsx";
import StudentRegister from "./pages/student/Register.jsx";
import ProfileForm from "./pages/student/ProfileForm.jsx";
import RecruiterLogin from "./pages/recruiter/Login.jsx";
import RecruiterRegister from "./pages/recruiter/Register.jsx";
import Interview from "./pages/student/Interview.jsx";
import RecruiterDashboard from "./pages/recruiter/Dashboard.jsx";
import PostJob from "./pages/recruiter/PostJob.jsx";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/student/login" element={<StudentLogin />} />
        <Route path="/student/register" element={<StudentRegister />} /> 
        <Route path="/student/profile" element={<ProfileForm />} />
        <Route path="/recruiter/login" element={<RecruiterLogin />} />   
        <Route path="/recruiter/register" element={<RecruiterRegister />} />
        <Route path="/recruiter/dashboard" element={<RecruiterDashboard />} />
        <Route path="/recruiter/post-job" element={<PostJob />} />
        <Route path="/user/interview" element={
          <ProtectedRoute>
            <Interview />
          </ProtectedRoute>
        } />
    
      </Routes>
    </Router>
  );
}

export default App;







