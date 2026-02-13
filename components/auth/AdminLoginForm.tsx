"use client";

import { useState, useEffect, FormEvent, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  Loader2,
  CheckCircle2,
} from "lucide-react";

interface AdminLoginFormProps {
  initialEmail?: string;
  initialError?: string;
  initialSuccess?: string;
}

function AdminLoginFormContent({ 
  initialEmail = "", 
  initialError = undefined, 
  initialSuccess = undefined 
}: AdminLoginFormProps) {
  const searchParams = useSearchParams();

  // Check for success messages from URL params (client-side only for dynamic updates)
  const verified = searchParams.get("verified");
  const registered = searchParams.get("registered");
  const errorParam = searchParams.get("error");

  const [formData, setFormData] = useState({
    email: initialEmail,
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(initialError || null);
  const [success, setSuccess] = useState<string | null>(initialSuccess || null);

  // Show success/error messages from URL params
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
    // Clear errors when user types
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
    } catch (err: unknown) {
      console.error("Login error:", err);
      const errorMessage = err instanceof Error ? err.message : "An error occurred during login. Please try again.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-form-section">
      <div className="login-form-container">
        <div className="login-form-header">
          <h2 className="login-form-title">Admin Sign In</h2>
          <p className="login-form-subtitle">
            Enter your administrator credentials to access the admin dashboard
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="login-error">
            <AlertCircle className="w-5 h-5" />
            <span>{error}</span>
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="login-success">
            <CheckCircle2 className="w-5 h-5" />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form">
          {/* Email Input */}
          <div className="login-form-group">
            <label htmlFor="email" className="login-form-label">
              Email Address
            </label>
            <div className="login-form-input-wrapper">
              <Mail className="login-form-input-icon" />
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="admin@gnu.ac.in"
                className="login-form-input"
                disabled={loading}
                autoComplete="email"
                required
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="login-form-group">
            <label htmlFor="password" className="login-form-label">
              Password
            </label>
            <div className="login-form-input-wrapper">
              <Lock className="login-form-input-icon" />
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter your admin password"
                className="login-form-input"
                disabled={loading}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="login-form-password-toggle"
                disabled={loading}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="login-form-submit"
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <Loader2 className="w-5 h-5 animate-spin" />
                Signing in...
              </div>
            ) : (
              "Sign In as Admin"
            )}
          </button>
        </form>

        {/* Links */}
        <div className="login-form-links">
          <div className="login-form-link">
            Need an admin account?{" "}
            <Link href="/admin-register" className="login-form-link-anchor">
              Register here
            </Link>
          </div>
          <div className="login-form-link">
            <Link href="/login" className="login-form-link-anchor">
              ← Back to Student Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginForm({ 
  initialEmail = "", 
  initialError = undefined, 
  initialSuccess = undefined 
}: AdminLoginFormProps) {
  return (
    <Suspense fallback={
      <div className="login-form-section">
        <div className="login-form-container">
          <div className="login-form-header">
            <h2 className="login-form-title">Loading...</h2>
          </div>
        </div>
      </div>
    }>
      <AdminLoginFormContent 
        initialEmail={initialEmail}
        initialError={initialError}
        initialSuccess={initialSuccess}
      />
    </Suspense>
  );
}
