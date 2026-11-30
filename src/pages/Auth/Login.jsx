import React, { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  FiLock,
  FiMail,
  FiArrowRight,
  FiCheckCircle,
  FiAlertCircle,
  FiShield,
} from "react-icons/fi";
import { useAuth } from "../../context/useAuth";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login, isAuthenticated, currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectUrl = searchParams.get("redirect") || "/admin";

  const handleStandardLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Please enter your authorized email address.");
      return;
    }

    if (!password) {
      setError("Please enter your account password.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Determine role from email / credentials
      const normalizedEmail = email.trim().toLowerCase();
      const role = normalizedEmail.includes("admin") ? "admin" : "intern";

      const result = login(normalizedEmail, password, role);
      if (result.success) {
        navigate(redirectUrl);
      } else {
        setError(result.error || "Authentication failed. Please verify your credentials.");
      }
    } catch {
      setError("An unexpected error occurred during authentication.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Internal Console Sign-In | CraffixWeb Technologies</title>
      </Helmet>

      <div className="login-page-wrapper">
        <div className="login-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="login-card"
          >
            {/* Header */}
            <div className="login-card-header">
              <span className="login-badge">INTERNAL CONSOLE ACCESS</span>
              <h1 className="login-title">Staff & Admin Sign-In</h1>
              <p className="login-subtitle">
                Authorized administration access for CraffixWeb operations and management.
              </p>
            </div>

            {/* Currently Logged In Banner */}
            {isAuthenticated && currentUser && (
              <div className="current-session-box">
                <FiCheckCircle className="session-ico" />
                <div className="session-info">
                  <p>
                    Signed in as <strong>{currentUser.name}</strong> ({currentUser.role})
                  </p>
                  <div className="session-actions">
                    <button
                      type="button"
                      className="session-continue-btn"
                      onClick={() => navigate(redirectUrl)}
                    >
                      Continue &rarr;
                    </button>
                    <button type="button" className="session-logout-btn" onClick={logout}>
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Error notice */}
            {error && (
              <div className="login-error-notice">
                <FiAlertCircle />
                <span>{error}</span>
              </div>
            )}

            {/* Standard Form */}
            <form onSubmit={handleStandardLogin} className="login-form">
              <div className="form-group">
                <label>Authorized Email Address</label>
                <div className="input-wrap">
                  <FiMail className="input-ico" />
                  <input
                    type="email"
                    placeholder="admin@craffix.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                    }}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Password</label>
                <div className="input-wrap">
                  <FiLock className="input-ico" />
                  <input
                    type="password"
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="login-submit-btn"
                disabled={isSubmitting}
              >
                <FiShield style={{ marginRight: 6 }} />
                <span>{isSubmitting ? "Authenticating..." : "Sign In to Console"}</span>
                <FiArrowRight style={{ marginLeft: "auto" }} />
              </button>
            </form>

            <div className="login-card-footer">
              <Link to="/" className="return-events-link">
                &larr; Return to CraffixWeb Home
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}

export default Login;
