import React from "react";

export default function AuthLayout({ title, subtitle, children, linkText, linkHref }) {
  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "Arial, sans-serif" }}>
      {/* Left side */}
      <div style={{ flex: 1, padding: "4rem", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontWeight: "bold", marginBottom: "2rem" }}>Your Logo</div>
        <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>{title}</h1>
        <p style={{ fontSize: "1.2rem", color: "#444", marginBottom: "2rem" }}>{subtitle}</p>
        <p style={{ fontSize: "0.9rem", color: "#666" }}>
          {linkText}{" "}
          <a href={linkHref} style={{ color: "#5c4ee5", textDecoration: "none" }}>
            {linkText.includes("Register") ? "Register here !" : "Login here !"}
          </a>
        </p>
      </div>

      {/* Right side */}
      <div
        style={{
          flex: 1,
          padding: "4rem",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: "#fff",
          boxShadow: "0 0 60px rgba(92, 78, 229, 0.15)",
          borderRadius: "0.5rem",
          maxWidth: "400px",
          margin: "auto",
          minHeight: "400px",
        }}
      >
        {children}
      </div>
    </div>
  );
}
