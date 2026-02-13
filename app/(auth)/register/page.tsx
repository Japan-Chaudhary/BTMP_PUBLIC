// ============================================
// FILE: app/(auth)/register/page.tsx
// PURPOSE: Register page with server-side rendering + client form
// ============================================

import { Bus } from "lucide-react";
import Link from "next/link";
import RegisterForm from "@/components/auth/RegisterForm";
import "./register.css";

interface RegisterPageProps {
  searchParams: {
    step?: string;
    error?: string;
  };
}

export default function RegisterPage({ searchParams }: RegisterPageProps) {
  // Server-side processing of URL parameters
  const initialStep = parseInt(searchParams.step || "1");
  const initialError = getErrorMessage(searchParams.error);

  return (
    <div className="register-page">
      <div className="register-container">
        {/* Left Side - Branding (Server Component) */}
        <div className="register-branding">
          <div className="register-branding-content">
            <Link href="/" className="register-logo">
              <div className="register-logo-icon">
                <Bus className="w-10 h-10" />
              </div>
              <h1 className="register-logo-text">BusTrack Pro</h1>
            </Link>

            <h2 className="register-branding-title">Join Campus Transport</h2>

            <p className="register-branding-subtitle">
              Create your account to access digital bus passes, real-time
              schedules, and more.
            </p>

            {/* Progress Steps */}
            <div className="register-steps">
              <div
                className={`register-step ${initialStep >= 1 ? "active" : ""}`}
              >
                <div className="register-step-number">1</div>
                <div className="register-step-info">
                  <div className="register-step-title">Personal Info</div>
                  <div className="register-step-desc">Basic details</div>
                </div>
              </div>
              <div
                className={`register-step ${initialStep >= 2 ? "active" : ""}`}
              >
                <div className="register-step-number">2</div>
                <div className="register-step-info">
                  <div className="register-step-title">Contact Details</div>
                  <div className="register-step-desc">Location & ID</div>
                </div>
              </div>
              <div
                className={`register-step ${initialStep >= 3 ? "active" : ""}`}
              >
                <div className="register-step-number">3</div>
                <div className="register-step-info">
                  <div className="register-step-title">Security</div>
                  <div className="register-step-desc">Create password</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form (Client Component) */}
        <RegisterForm 
          initialStep={initialStep}
          initialError={initialError}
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
      case "enrollment_exists":
        return "This enrollment number is already registered.";
      default:
        return "An error occurred. Please try again.";
    }
  }
}
