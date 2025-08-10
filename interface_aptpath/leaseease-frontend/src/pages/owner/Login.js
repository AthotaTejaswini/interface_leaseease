// src/pages/owner/Login.jsx
import React from "react";
import AuthLayout from "../../components/AuthLayout";

export default function OwnerLogin() {
  return (
    <AuthLayout
      title="Sign in to"
      subtitle="Lorem Ipsum is simply"
      linkText="If you don't have an account register"
      linkHref="/owner/signup"
    >
      <form style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <input type="text" placeholder="Enter email or user name" style={inputStyle} />
        <input type="password" placeholder="Password" style={inputStyle} />
        <a href="#" style={{ fontSize: "0.75rem", color: "#666", alignSelf: "flex-end" }}>
          Forgot password ?
        </a>
        <button type="submit" style={buttonStyle}>Login</button>
      </form>
    </AuthLayout>
  );
}

const inputStyle = {
  padding: "0.75rem",
  borderRadius: "0.25rem",
  border: "1px solid #ddd",
  backgroundColor: "#f4f1ff",
};

const buttonStyle = {
  backgroundColor: "#5c4ee5",
  color: "white",
  padding: "0.75rem",
  borderRadius: "0.5rem",
  border: "none",
  fontWeight: "bold",
  cursor: "pointer",
  boxShadow: "0 10px 15px rgba(92, 78, 229, 0.3)",
};
