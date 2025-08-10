import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import AuthPage from "./pages/AuthPage"; // adjust path if needed


// Import User pages
import UserLogin from "./pages/user/Login";
import UserSignup from "./pages/user/Signup";

// Import Owner pages
import OwnerLogin from "./pages/owner/Login";
import OwnerSignup from "./pages/owner/Signup";

function App() {
  return (
    <Router>
      <nav style={{ padding: "1rem", backgroundColor: "#eee" }}>
        <Link to="/" style={{ marginRight: "1rem" }}>Home</Link>
        <Link to="/user/login" style={{ marginRight: "1rem" }}>User Login</Link>
        <Link to="/user/signup" style={{ marginRight: "1rem" }}>User Signup</Link>
        <Link to="/owner/login" style={{ marginRight: "1rem" }}>Owner Login</Link>
        <Link to="/owner/signup">Owner Signup</Link>
      </nav>
      
      <Routes>
        {/* Default route */}
        <Route path="/" element={<h1>   Welcome to LeaseEase  </h1>} />
        <Route path="/auth" element={<AuthPage />} />


        {/* User Routes */}
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/user/signup" element={<UserSignup />} />

        {/* Owner Routes */}
        <Route path="/owner/login" element={<OwnerLogin />} />
        <Route path="/owner/signup" element={<OwnerSignup />} />
      </Routes>
    </Router>
  );
}

export default App;
