import React from "react";
import { useNavigate } from "react-router-dom";

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div
      className="phone-frame"
      style={{
        justifyContent: "flex-end",
        paddingBottom: 48,
      }}
    >
      <div>
        <h1>Welcome to PopX</h1>

        <p className="subtitle">
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit.
        </p>

        <button
          className="btn-primary"
          onClick={() => navigate("/register")}
        >
          Create Account
        </button>

        <button
          className="btn-secondary"
          onClick={() => navigate("/login")}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}