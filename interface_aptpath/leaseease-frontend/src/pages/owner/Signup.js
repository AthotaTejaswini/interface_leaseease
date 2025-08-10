// src/pages/owner/Signup.jsx
import React from "react";
import AuthLayout from "../../components/AuthLayout";

export default function OwnerSignup() {
  return (
    <AuthLayout
      title="Sign Up to"
      subtitle="Lorem Ipsum is simply"
      linkText="If you already have an account"
      linkHref="/owner/login"
    >
      <form style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <input type="email" placeholder="Enter Email" style={inputStyle} />
        <input type="text" placeholder="Create User name" style={inputStyle} />
        <input type="text" placeholder="Contact number" style={inputStyle} />
        <input type="password" placeholder="Password" style={inputStyle} />
        <input type="password" placeholder="Confirm Password" style={inputStyle} />
        <button type="submit" style={buttonStyle}>Register</button>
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
