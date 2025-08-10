// src/pages/AuthPage.js
import React, { useState } from "react";
import AuthLayout from "../components/AuthLayout"; // path from src/pages -> src/components

export default function AuthPage() {
  const [role, setRole] = useState("user"); // "user" or "owner"
  const [mode, setMode] = useState("login"); // "login" or "signup"
  const [message, setMessage] = useState("");

  const isUser = role === "user";
  const isLogin = mode === "login";

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(`${isLogin ? "Logged in" : "Registered"} successfully as ${role}`);
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <AuthLayout
      title={isLogin ? "Sign in to" : "Sign Up to"}
      subtitle="Lorem Ipsum is simply"
      linkText={isLogin ? "If you don't have an account register" : "If you already have an account"}
      linkHref="#"
    >
      {/* Role switch (User / Owner) */}
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <button type="button" onClick={() => setRole("user")} style={tabStyle(role === "user")}>
          User
        </button>
        <button type="button" onClick={() => setRole("owner")} style={tabStyle(role === "owner")}>
          Owner
        </button>
      </div>

      {/* Mode switch (Login / Signup) */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <button type="button" onClick={() => setMode("login")} style={tabStyle(mode === "login")}>
          Login
        </button>
        <button type="button" onClick={() => setMode("signup")} style={tabStyle(mode === "signup")}>
          Signup
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {/* Signup-only fields */}
        {!isLogin && <input type="email" placeholder="Enter Email" style={inputStyle} required />}
        {!isLogin && <input type="text" placeholder="Create Username" style={inputStyle} required />}
        {!isLogin && <input type="text" placeholder="Contact number" style={inputStyle} required />}

        {/* Common fields */}
        <input
          type="text"
          placeholder={isLogin ? "Enter email or user name" : "Enter email or user name"}
          style={inputStyle}
          required
        />
        <input type="password" placeholder="Password" style={inputStyle} required />
        {!isLogin && <input type="password" placeholder="Confirm Password" style={inputStyle} required />}

        {isLogin && (
          <a href="#" style={{ fontSize: "0.75rem", color: "#666", alignSelf: "flex-end" }}>
            Forgot password ?
          </a>
        )}

        <button type="submit" style={buttonStyle}>
          {isLogin ? "Login" : "Register"}
        </button>

        {message && <div style={{ color: "green", marginTop: 6 }}>{message}</div>}
      </form>
    </AuthLayout>
  );
}

/* small styles */
const tabStyle = (active) => ({
  padding: "0.5rem 0.9rem",
  borderRadius: 999,
  border: active ? "none" : "1px solid #e6e6ee",
  backgroundColor: active ? "#5c4ee5" : "#f4f1ff",
  color: active ? "white" : "#333",
  cursor: "pointer",
});

const inputStyle = {
  padding: "0.75rem",
  borderRadius: "0.5rem",
  border: "1px solid #eee",
  backgroundColor: "#f9f7ff",
};

const buttonStyle = {
  backgroundColor: "#5c4ee5",
  color: "white",
  padding: "0.75rem",
  borderRadius: "0.5rem",
  border: "none",
  fontWeight: "bold",
  cursor: "pointer",
  boxShadow: "0 10px 15px rgba(92,78,229,0.2)",
};
