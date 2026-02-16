// ============================================
// FILE: app/admin-login/page.tsx
// PURPOSE: Admin login page with server-side rendering + client form
// ============================================

import { Shield } from "lucide-react";
import AdminLoginForm from "@/components/auth/AdminLoginFormTailwind";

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
    <AdminLoginForm 
      initialEmail={initialEmail}
      initialError={initialError}
      initialSuccess={initialSuccess}
    />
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
