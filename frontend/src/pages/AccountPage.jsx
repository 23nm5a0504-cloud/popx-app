import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";

export default function AccountPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // Get user initials for avatar placeholder
  const initials = user?.fullName
    ? user.fullName.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "??";

  return (
    <div className="phone-frame">
      <h1 style={{ fontSize: 20, marginBottom: 24 }}>Account Settings</h1>

      {/* Profile card */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
        {/* Avatar */}
        <div style={{ position: "relative" }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #7b68ee, #a091f0)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: 22,
              fontWeight: 800,
              flexShrink: 0,
            }}
          >
            {initials}
          </div>
          {/* Camera icon badge */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              right: 0,
              width: 22,
              height: 22,
              borderRadius: "50%",
              background: "#7b68ee",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "2px solid #fff",
              cursor: "pointer",
            }}
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
              <circle cx="12" cy="13" r="4"/>
            </svg>
          </div>
        </div>

        {/* Name & email */}
        <div>
          <p style={{ fontWeight: 800, fontSize: 15, color: "#1a1a2e" }}>
            {user?.fullName || "—"}
          </p>
          <p style={{ fontSize: 13, color: "#9097a1", marginTop: 2 }}>
            {user?.email || "—"}
          </p>
        </div>
      </div>

      <p className="subtitle">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
        Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat,
        Sed Diam
      </p>

      <hr style={{ border: "none", borderTop: "1px solid #eef0f4", margin: "20px 0" }} />

      {/* Extra info */}
      {user?.phoneNumber && (
        <div style={{ marginBottom: 12 }}>
          <p style={{ fontSize: 11, color: "#7b68ee", fontWeight: 700, marginBottom: 2 }}>
            Phone Number
          </p>
          <p style={{ fontSize: 14, color: "#1a1a2e" }}>{user.phoneNumber}</p>
        </div>
      )}

      {user?.companyName && (
        <div style={{ marginBottom: 12 }}>
          <p style={{ fontSize: 11, color: "#7b68ee", fontWeight: 700, marginBottom: 2 }}>
            Company
          </p>
          <p style={{ fontSize: 14, color: "#1a1a2e" }}>{user.companyName}</p>
        </div>
      )}

      <div style={{ marginBottom: 24 }}>
        <p style={{ fontSize: 11, color: "#7b68ee", fontWeight: 700, marginBottom: 2 }}>
          Account Type
        </p>
        <p style={{ fontSize: 14, color: "#1a1a2e" }}>
          {user?.isAgency ? "Agency" : "Individual"}
        </p>
      </div>

      <button className="btn-secondary" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}
