import React from "react";
import { useNavigate } from "react-router-dom";

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div className="phone-frame" style={{ justifyContent: "flex-end", paddingBottom: 48 }}>
      {/* Decorative dots area */}
      <div style={{ flex: 1, position: "relative" }}>
        {[
          { top: "8%",  left: "10%",  size: 40 },
          { top: "14%", left: "35%",  size: 36 },
          { top: "16%", left: "50%",  size: 34 },
          { top: "23%", left: "44%",  size: 32 },
          { top: "30%", left: "50%",  size: 30 },
          { top: "38%", left: "57%",  size: 28 },
          { top: "44%", left: "63%",  size: 28 },
          { top: "50%", left: "70%",  size: 28 },
          { top: "57%", left: "70%",  size: 28 },
          { top: "63%", left: "60%",  size: 28 },
          { top: "62%", left: "38%",  size: 32 },
          { top: "5%",  left: "72%",  size: 32 },
        ].map((dot, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: dot.top,
              left: dot.left,
              width: dot.size,
              height: dot.size,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #e8a44a, #c47f25)",
              boxShadow: "0 2px 6px rgba(196,127,37,0.35)",
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div>
        <h1>Welcome to PopX</h1>
        <p className="subtitle">
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit.
        </p>

        <button className="btn-primary" onClick={() => navigate("/register")}>
          Create Account
        </button>

        <button className="btn-secondary" onClick={() => navigate("/login")}>
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}
