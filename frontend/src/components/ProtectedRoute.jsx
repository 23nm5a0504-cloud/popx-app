import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="phone-frame" style={{ alignItems: "center", justifyContent: "center" }}>
        <div className="spinner" style={{ borderColor: "rgba(123,104,238,0.3)", borderTopColor: "#7b68ee", width: 32, height: 32, border: "3px solid" }} />
      </div>
    );
  }

  return user ? children : <Navigate to="/login" replace />;
}
