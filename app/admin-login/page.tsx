// ============================================
// FILE: app/admin-login/page.tsx
// PURPOSE: Admin login page with server-side rendering + client form
// ============================================

import { Shield } from "lucide-react";
import AdminLoginForm from "@/components/auth/AdminLoginForm";
import "./login.css";

interface AdminLoginPageProps {
  searchParams: {
    verified?: string;
    registered?: string;
    error?: string;
    email?: string;
  };
}

export default function AdminLoginPage({ searchParams }: AdminLoginPageProps) {
  // Server-side processing of URL parameters
  const initialEmail = searchParams.email || "";
  const initialError = getErrorMessage(searchParams.error);
  const initialSuccess = getSuccessMessage(searchParams.verified, searchParams.registered);

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Left Side - Branding (Server Component) */}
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

        {/* Right Side - Login Form (Client Component) */}
        <AdminLoginForm 
          initialEmail={initialEmail}
          initialError={initialError}
          initialSuccess={initialSuccess}
        />
      </div>
    </div>
  );

  // Server-side error message processing
  function getErrorMessage(errorParam?: string): string | undefined {
    if (!errorParam) return undefined;
    
    switch (errorParam) {
      case "verification_failed":
        return "Email verification failed. Please try again.";
      case "invalid_token":
      case "invalid_or_expired_token":
        return "Invalid or expired verification link.";
      case "access_denied":
        return "Access denied. Only existing administrators can create new admin accounts.";
      case "unauthorized":
        return "Invalid credentials. Please try again.";
      case "account_locked":
        return "Account locked. Please contact support.";
      case "session_expired":
        return "Your session has expired. Please sign in again.";
      default:
        return "An error occurred. Please try again.";
    }
  }

  // Server-side success message processing
  function getSuccessMessage(verified?: string, registered?: string): string | undefined {
    if (verified === "true") {
      return "Email verified successfully! You can now sign in.";
    }
    if (registered === "true") {
      return "Registration successful! Please check your email to verify your account.";
    }
    if (verified === "registered") {
      return "Registration successful! Please sign in to your account.";
    }
    return undefined;
  }
}
