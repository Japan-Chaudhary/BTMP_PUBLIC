// ============================================
// FILE: app/admin-register/page.tsx
// PURPOSE: Admin register page with server-side rendering + client form
// ============================================

import { Shield } from "lucide-react";
import AdminRegisterForm from "@/components/auth/AdminRegisterForm";
import "./login.css";

interface AdminRegisterPageProps {
  searchParams: {
    error?: string;
    success?: string;
  };
}

export default function AdminRegisterPage({ searchParams }: AdminRegisterPageProps) {
  // Server-side processing of URL parameters
  const initialError = getErrorMessage(searchParams.error);
  const initialSuccess = getSuccessMessage(searchParams.success);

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
              Join the Administrative Team
            </h2>

            <p className="login-branding-subtitle">
              Create your admin account to manage the campus transportation
              system efficiently.
            </p>

            <div className="login-features">
              <div className="login-feature-item">
                <div className="login-feature-icon">✓</div>
                <span>Manage Bus Fleet</span>
              </div>
              <div className="login-feature-item">
                <div className="login-feature-icon">✓</div>
                <span>Control Routes & Schedules</span>
              </div>
              <div className="login-feature-item">
                <div className="login-feature-icon">✓</div>
                <span>Monitor Bookings</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Registration Form (Client Component) */}
        <AdminRegisterForm 
          initialError={initialError}
          initialSuccess={initialSuccess}
        />
      </div>
    </div>
  );

  // Server-side error message processing
  function getErrorMessage(errorParam?: string): string | null {
    if (!errorParam) return null;
    
    switch (errorParam) {
      case "email_exists":
        return "An account with this email already exists.";
      case "invalid_email":
        return "Please enter a valid email address.";
      case "weak_password":
        return "Password does not meet security requirements.";
      case "invalid_mobile":
        return "Please enter a valid mobile number.";
      case "access_denied":
        return "Access denied. Only existing administrators can create new admin accounts.";
      case "registration_failed":
        return "Registration failed. Please try again.";
      default:
        return "An error occurred. Please try again.";
    }
  }

  // Server-side success message processing
  function getSuccessMessage(successParam?: string): string | null {
    if (!successParam) return null;
    
    switch (successParam) {
      case "registered":
        return "Registration successful! Please check your email to verify your account.";
      case "verified":
        return "Email verified successfully! You can now sign in.";
      default:
        return null;
    }
  }
}
