import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api";
import { useAuth } from "../AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.email.trim()) errs.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email.";
    if (!form.password) errs.password = "Password is required.";
    return errs;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
    setApiError("");
  };

  const handleSubmit = async () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const res = await loginUser(form);
      login(res.data.token, res.data.user);
      navigate("/account");
    } catch (err) {
      setApiError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="phone-frame">
      <h1>Signin to your<br />PopX account</h1>
      <p className="subtitle">
        Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit.
      </p>

      {apiError && <div className="alert alert-error">{apiError}</div>}

      {/* Email */}
      <div className="field-group">
        <label>Email Address</label>
        <input
          type="email"
          name="email"
          placeholder="Enter email address"
          value={form.email}
          onChange={handleChange}
          className={errors.email ? "error-input" : ""}
        />
        {errors.email && <p className="error-text">{errors.email}</p>}
      </div>

      {/* Password */}
      <div className="field-group">
        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={form.password}
          onChange={handleChange}
          className={errors.password ? "error-input" : ""}
        />
        {errors.password && <p className="error-text">{errors.password}</p>}
      </div>

      <button className="btn-primary" onClick={handleSubmit} disabled={loading}>
        {loading && <span className="spinner" />}
        Login
      </button>

      <p style={{ textAlign: "center", marginTop: 16, fontSize: 13, color: "#9097a1" }}>
        Don't have an account?{" "}
        <span
          style={{ color: "#7b68ee", fontWeight: 700, cursor: "pointer" }}
          onClick={() => navigate("/register")}
        >
          Create one
        </span>
      </p>
    </div>
  );
}
