// ============================================
// FILE: app/(auth)/forgot-password/page.tsx
// PURPOSE: Forgot password page with server-side rendering + client form
// ============================================

import { Key } from "lucide-react";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";
import "../login/login.css";

interface ForgotPasswordPageProps {
  searchParams: {
    email?: string;
    step?: string;
    error?: string;
  };
}

export default function ForgotPasswordPage({ searchParams }: ForgotPasswordPageProps) {
  // Server-side processing of URL parameters
  const initialEmail = searchParams.email || "";
  const initialStep = getInitialStep(searchParams.step);
  const initialError = getErrorMessage(searchParams.error);

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Left Side - Branding (Server Component) */}
        <div className="login-branding">
          <div className="login-branding-content">
            <div className="login-logo">
              <div className="login-logo-icon">
                <Key className="w-10 h-10" />
              </div>
              <h1 className="login-logo-text">Password Reset</h1>
            </div>

            <h2 className="login-branding-title">
              {initialStep === "email" && "Forgot Your Password?"}
              {initialStep === "otp" && "Verify Your Identity"}
              {initialStep === "reset" && "Set New Password"}
            </h2>

            <p className="login-branding-subtitle">
              {initialStep === "email" &&
                "Enter your email address and we'll send you an OTP to reset your password."}
              {initialStep === "otp" &&
                "Enter the 6-digit OTP sent to your email address."}
              {initialStep === "reset" &&
                "Choose a strong new password for your account."}
            </p>

            <div className="login-features">
              <div className="login-feature-item">
                <div className="login-feature-icon">🔐</div>
                <span>Secure OTP Verification</span>
              </div>
              <div className="login-feature-item">
                <div className="login-feature-icon">⏰</div>
                <span>10-Minute Expiry</span>
              </div>
              <div className="login-feature-item">
                <div className="login-feature-icon">🔄</div>
                <span>Easy Password Reset</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form (Client Component) */}
        <ForgotPasswordForm 
          initialEmail={initialEmail}
          initialStep={initialStep}
          initialError={initialError}
        />
      </div>
    </div>
  );

  // Server-side step processing
  function getInitialStep(stepParam?: string): "email" | "otp" | "reset" {
    switch (stepParam) {
      case "otp":
        return "otp";
      case "reset":
        return "reset";
      default:
        return "email";
    }
  }

  // Server-side error message processing
  function getErrorMessage(errorParam?: string): string | null {
    if (!errorParam) return null;
    
    switch (errorParam) {
      case "email_not_found":
        return "No account found with this email address.";
      case "invalid_otp":
        return "Invalid or expired OTP. Please try again.";
      case "otp_expired":
        return "OTP has expired. Please request a new one.";
      case "weak_password":
        return "Password does not meet security requirements.";
      case "reset_failed":
        return "Password reset failed. Please try again.";
      default:
        return "An error occurred. Please try again.";
    }
  }
}
