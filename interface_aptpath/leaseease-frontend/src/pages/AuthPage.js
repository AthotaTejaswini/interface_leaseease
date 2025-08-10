import React, { useState } from "react";

export default function AuthPage() {
  const [role, setRole] = useState("user"); // user or owner
  const [mode, setMode] = useState("login"); // login or signup

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(`${mode} as ${role}`);
    // Here you can call your API for login/signup
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
      <h2>{mode === "login" ? "Login" : "Sign Up"} - {role}</h2>

      {/* Role Switch */}
      <div>
        <button onClick={() => setRole("user")} disabled={role === "user"}>
          User
        </button>
        <button onClick={() => setRole("owner")} disabled={role === "owner"}>
          Owner
        </button>
      </div>

      {/* Mode Switch */}
      <div>
        <button onClick={() => setMode("login")} disabled={mode === "login"}>
          Login
        </button>
        <button onClick={() => setMode("signup")} disabled={mode === "signup"}>
          Sign Up
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" required /><br />
        <input type="password" placeholder="Password" required /><br />
        {mode === "signup" && <input type="text" placeholder="Full Name" required />}
        <br />
        <button type="submit">
          {mode === "login" ? "Login" : "Sign Up"}
        </button>
      </form>
    </div>
  );
}
