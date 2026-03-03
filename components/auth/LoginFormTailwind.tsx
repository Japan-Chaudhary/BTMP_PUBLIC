"use client";

import { useState, useEffect, Suspense } from "react";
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

interface LoginFormProps {
  initialEmail?: string;
  initialError?: string;
  initialSuccess?: string;
}

function LoginFormContent({ 
  initialEmail = "", 
  initialError = undefined, 
  initialSuccess = undefined 
}: LoginFormProps) {
  const searchParams = useSearchParams();

  // Check for success messages from URL params (client-side only for dynamic updates)
  const verified = searchParams.get("verified");
  const resetSuccess = searchParams.get("reset");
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
    if (resetSuccess === "success") {
      setSuccess("Password reset successful! Please sign in with your new password.");
    }
    if (errorParam) {
      if (errorParam === "verification_failed") {
        setError("Email verification failed. Please try again.");
      } else if (errorParam === "invalid_token" || errorParam === "invalid_or_expired_token") {
        setError("Invalid or expired verification link.");
      } else if (errorParam === "unauthorized") {
        setError("Invalid credentials. Please try again.");
      } else if (errorParam === "account_locked") {
        setError("Account locked. Please contact support.");
      } else if (errorParam === "session_expired") {
        setError("Your session has expired. Please sign in again.");
      }
    }
  }, [verified, resetSuccess, errorParam]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (error) setError(null);
    if (success) setSuccess(null);
  };

  const validateForm = () => {
    if (!formData.email) {
      setError("Email is required");
      return false;
    }
    if (!formData.password) {
      setError("Password is required");
      return false;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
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
        setSuccess("Login successful! Redirecting...");

        // Redirect based on user role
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
    <div className="flex flex-col justify-center px-8 py-12 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-white">Welcome Back</h1>
        <p className="text-slate-400">
          Enter your credentials to access your account
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-3 p-4 bg-red-500/20 border border-red-500/30 rounded-xl text-red-300">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Success Message */}
      {success && (
        <div className="flex items-center gap-3 p-4 bg-green-500/20 border border-green-500/30 rounded-xl text-green-300">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Email/Enrollment ID Input */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
            Email Address or Enrollment ID
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              id="email"
              name="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              placeholder="your.email@gnu.ac.in or 23012011032"
              autoComplete="email"
              required
              disabled={loading}
            />
          </div>
        </div>

        {/* Password Input */}
        <div className="space-y-2">
          <label htmlFor="password" className="block text-sm font-medium text-slate-300">
            Password
          </label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Enter your password"
              className="w-full pl-12 pr-12 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all disabled:opacity-50"
              disabled={loading}
              autoComplete="current-password"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-300 transition-colors"
              disabled={loading}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Forgot Password Link */}
        <div className="text-right">
          <Link 
            href="/forgot-password" 
            className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
          >
            Forgot your password?
          </Link>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-linear-to-br from-purple-600 to-blue-600 text-white font-medium rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/40 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {loading ? (
            <div className="flex items-center justify-center gap-2">
              <Loader2 className="w-5 h-5 animate-spin" />
              Signing in...
            </div>
          ) : (
            "Sign In"
          )}
        </button>
      </form>

      {/* Register Link */}
      <div className="text-center space-y-4">
        <div className="text-slate-400">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-purple-400 hover:text-purple-300 transition-colors font-medium">
            Sign up
          </Link>
        </div>
        
        <div className="text-slate-500 text-sm">
          Are you an administrator?{" "}
          <Link href="/admin-login" className="text-purple-400 hover:text-purple-300 transition-colors font-medium">
            Admin Portal
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function LoginFormTailwind({ 
  initialEmail = "", 
  initialError = undefined, 
  initialSuccess = undefined 
}: LoginFormProps) {
  return (
    <Suspense fallback={
      <div className="flex flex-col justify-center px-8 py-12 space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-white">Loading...</h1>
        </div>
      </div>
    }>
      <LoginFormContent 
        initialEmail={initialEmail}
        initialError={initialError}
        initialSuccess={initialSuccess}
      />
    </Suspense>
  );
}
