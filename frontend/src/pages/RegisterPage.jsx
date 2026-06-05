import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../api";
import { useAuth } from "../AuthContext";

const initialForm = {
  fullName: "",
  phoneNumber: "",
  email: "",
  password: "",
  companyName: "",
  isAgency: true,
};

export default function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  // ── Validation ──────────────────────────────────────────────────────────────
  const validate = () => {
    const errs = {};

    if (!form.fullName.trim())
      errs.fullName = "Full name is required.";

    if (!form.phoneNumber.trim())
      errs.phoneNumber = "Phone number is required.";
    else if (!/^\+?[0-9\s\-()]{7,15}$/.test(form.phoneNumber))
      errs.phoneNumber = "Enter a valid phone number.";

    if (!form.email.trim())
      errs.email = "Email address is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email address.";

    if (!form.password)
      errs.password = "Password is required.";
    else if (form.password.length < 6)
      errs.password = "Password must be at least 6 characters.";

    return errs;
  };

  // ── Handlers ────────────────────────────────────────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setApiError("");
  };

  const handleRadio = (value) => {
    setForm((prev) => ({ ...prev, isAgency: value }));
  };

  const handleSubmit = async () => {
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    setApiError("");

    try {
      const res = await registerUser({
        fullName: form.fullName.trim(),
        phoneNumber: form.phoneNumber.trim(),
        email: form.email.trim(),
        password: form.password,
        companyName: form.companyName.trim(),
        isAgency: form.isAgency,
      });
      login(res.data.token, res.data.user);
      navigate("/account");
    } catch (err) {
      setApiError(
        err.response?.data?.message || "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // ── Render ───────────────────────────────────────────────────────────────────
  return (
    <div className="phone-frame">
      <h1>
        Create your
        <br />
        PopX account
      </h1>

      {apiError && <div className="alert alert-error">{apiError}</div>}

      {/* Full Name */}
      <div className="field-group">
        <label>Full Name*</label>
        <input
          type="text"
          name="fullName"
          placeholder="Marry Doe"
          value={form.fullName}
          onChange={handleChange}
          className={errors.fullName ? "error-input" : ""}
          autoComplete="name"
        />
        {errors.fullName && <p className="error-text">{errors.fullName}</p>}
      </div>

      {/* Phone */}
      <div className="field-group">
        <label>Phone number*</label>
        <input
          type="tel"
          name="phoneNumber"
          placeholder="+91 98765 43210"
          value={form.phoneNumber}
          onChange={handleChange}
          className={errors.phoneNumber ? "error-input" : ""}
          autoComplete="tel"
        />
        {errors.phoneNumber && (
          <p className="error-text">{errors.phoneNumber}</p>
        )}
      </div>

      {/* Email */}
      <div className="field-group">
        <label>Email address*</label>
        <input
          type="email"
          name="email"
          placeholder="marry@example.com"
          value={form.email}
          onChange={handleChange}
          className={errors.email ? "error-input" : ""}
          autoComplete="email"
        />
        {errors.email && <p className="error-text">{errors.email}</p>}
      </div>

      {/* Password */}
      <div className="field-group">
        <label>Password*</label>
        <input
          type="password"
          name="password"
          placeholder="Min. 6 characters"
          value={form.password}
          onChange={handleChange}
          className={errors.password ? "error-input" : ""}
          autoComplete="new-password"
        />
        {errors.password && <p className="error-text">{errors.password}</p>}
      </div>

      {/* Company Name (optional) */}
      <div className="field-group">
        <label>Company name</label>
        <input
          type="text"
          name="companyName"
          placeholder="Your company (optional)"
          value={form.companyName}
          onChange={handleChange}
          autoComplete="organization"
        />
      </div>

      {/* Are you an Agency? */}
      <div className="radio-group">
        <p>Are you an Agency?*</p>
        <div className="radio-options">
          <label>
            <input
              type="radio"
              name="isAgency"
              checked={form.isAgency === true}
              onChange={() => handleRadio(true)}
            />
            Yes
          </label>
          <label>
            <input
              type="radio"
              name="isAgency"
              checked={form.isAgency === false}
              onChange={() => handleRadio(false)}
            />
            No
          </label>
        </div>
      </div>

      {/* Submit */}
      <button
        className="btn-primary"
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading && <span className="spinner" />}
        Create Account
      </button>

      <p
        style={{
          textAlign: "center",
          marginTop: 16,
          fontSize: 13,
          color: "#9097a1",
        }}
      >
        Already have an account?{" "}
        <span
          style={{ color: "#7b68ee", fontWeight: 700, cursor: "pointer" }}
          onClick={() => navigate("/login")}
        >
          Login
        </span>
      </p>
    </div>
  );
}
