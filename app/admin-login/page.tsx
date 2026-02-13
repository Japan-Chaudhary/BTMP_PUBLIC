"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  Loader2,
  Shield,
  CheckCircle2,
} from "lucide-react";
import "./login.css"; // Import CSS from local copy

export default function AdminLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const verified = searchParams.get("verified");
  const registered = searchParams.get("registered");
  const errorParam = searchParams.get("error");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (verified === "true") {
      setSuccess("Email verified successfully! You can now sign in.");
    }
    if (registered === "true") {
      setSuccess(
        "Registration successful! Please check your email to verify your account.",
      );
    }
    if (errorParam) {
      if (errorParam === "verification_failed") {
        setError("Email verification failed. Please try again.");
      } else if (
        errorParam === "invalid_token" ||
        errorParam === "invalid_or_expired_token"
      ) {
        setError("Invalid or expired verification link.");
      } else if (errorParam === "access_denied") {
        setError("Access denied. Only existing administrators can create new admin accounts.");
      }
    }
  }, [verified, registered, errorParam]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (error) setError(null);
    if (success) setSuccess(null);
  };

  const validateForm = (): boolean => {
    if (!formData.email || !formData.password) {
      setError("Please fill in all fields");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid email address");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Login failed");
      }

      if (data.success) {
        // Check if user is admin
        if (data.data.user.role !== "admin") {
          setError("Access denied. This portal is for administrators only.");
          setLoading(false);
          return;
        }

        setSuccess("Login successful! Redirecting...");

        // Redirect to admin dashboard
        setTimeout(() => {
          window.location.href = data.data.redirectTo;
        }, 1000);
      }
    } catch (err: any) {
      console.error("Login error:", err);
      setError(
        err.message || "An error occurred during login. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Left Side - Branding */}
        <div className="login-branding">
          <div className="login-branding-content">
            <div className="login-logo">
              <div className="login-logo-icon">
                <Shield className="w-10 h-10" />
              </div>
              <h1 className="login-logo-text">Admin Portal</h1>
            </div>

            <h2 className="login-branding-title">
              Welcome to the Control Center
            </h2>

            <p className="login-branding-subtitle">
              Sign in to manage buses, routes, schedules, and monitor the entire
              campus transportation system.
            </p>

            <div className="login-features">
              <div className="login-feature-item">
                <div className="login-feature-icon">✓</div>
                <span>Fleet Management</span>
              </div>
              <div className="login-feature-item">
                <div className="login-feature-icon">✓</div>
                <span>Route Optimization</span>
              </div>
              <div className="login-feature-item">
                <div className="login-feature-icon">✓</div>
                <span>Real-time Monitoring</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="login-form-section">
          <div className="login-form-container">
            <div className="login-form-header">
              <h2 className="login-form-title">Admin Sign In</h2>
              <p className="login-form-subtitle">
                Enter your credentials to access the admin panel
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="login-alert login-alert-error">
                <AlertCircle className="w-5 h-5" />
                <span>{error}</span>
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="login-alert login-alert-success">
                <CheckCircle2 className="w-5 h-5" />
                <span>{success}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="login-form">
              {/* Email Input */}
              <div className="login-input-group">
                <label htmlFor="email" className="login-label">
                  Admin Email Address
                </label>
                <div className="login-input-wrapper">
                  <Mail className="login-input-icon" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="admin@gnu.ac.in"
                    className="login-input"
                    disabled={loading}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="login-input-group">
                <label htmlFor="password" className="login-label">
                  Password
                </label>
                <div className="login-input-wrapper">
                  <Lock className="login-input-icon" />
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="Enter your password"
                    className="login-input"
                    disabled={loading}
                    autoComplete="current-password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="login-password-toggle"
                    disabled={loading}
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="login-options">
                <label className="login-checkbox-label">
                  <input
                    type="checkbox"
                    className="login-checkbox"
                    disabled={loading}
                  />
                  <span>Remember me</span>
                </label>
                <Link href="/forgot-password" className="login-forgot-link">
                  Forgot password?
                </Link>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="login-submit-btn"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Sign In to Admin Panel"
                )}
              </button>
            </form>

           
          </div>
        </div>
      </div>
    </div>
  );
}
