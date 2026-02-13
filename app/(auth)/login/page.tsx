// ============================================
// FILE: app/(auth)/login/page.tsx
// PURPOSE: Login page with server-side rendering + client form (Tailwind CSS)
// ============================================

import { Bus } from "lucide-react";
import LoginForm from "@/components/auth/LoginFormTailwind";

interface LoginPageProps {
  searchParams: {
    verified?: string;
    reset?: string;
    error?: string;
    email?: string;
  };
}

export default function LoginPage({ searchParams }: LoginPageProps) {
  // Server-side processing of URL parameters
  const initialEmail = searchParams.email || "";
  const initialError = getErrorMessage(searchParams.error);
  const initialSuccess = getSuccessMessage(searchParams.verified, searchParams.reset);

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-900 to-slate-800 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl bg-slate-800/80 backdrop-blur-xl border border-purple-500/20 rounded-3xl overflow-hidden shadow-2xl shadow-black/50 grid md:grid-cols-2 min-h-175">
        {/* Left Side - Branding (Server Component) */}
        <div className="relative p-12 flex items-center justify-center overflow-hidden bg-linear-to-br from-purple-600/20 to-blue-600/20">
          <div className="absolute inset-0 bg-linear-to-br from-purple-600/15 to-transparent rounded-full blur-3xl scale-150 animate-pulse"></div>
          
          <div className="relative z-10 space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-linear-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-purple-500/40">
                <Bus className="w-8 h-8" />
              </div>
              <h1 className="text-4xl font-extrabold bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                BusTrack Pro
              </h1>
            </div>

            <h2 className="text-4xl font-bold text-white leading-tight">
              Welcome Back to Campus Transport
            </h2>

            <p className="text-lg text-slate-300 leading-relaxed">
              Sign in to access your bus pass, view schedules, and manage your
              transportation needs.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-300">
                <div className="w-6 h-6 bg-green-500/20 border border-green-500/50 rounded-full flex items-center justify-center text-green-400 text-sm font-bold">
                  ✓
                </div>
                <span>Digital Bus Passes</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <div className="w-6 h-6 bg-green-500/20 border border-green-500/50 rounded-full flex items-center justify-center text-green-400 text-sm font-bold">
                  ✓
                </div>
                <span>Real-time Schedules</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <div className="w-6 h-6 bg-green-500/20 border border-green-500/50 rounded-full flex items-center justify-center text-green-400 text-sm font-bold">
                  ✓
                </div>
                <span>Payment History</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form (Client Component) */}
        <LoginForm 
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
  function getSuccessMessage(verified?: string, reset?: string): string | undefined {
    if (verified === "true") {
      return "Email verified successfully! You can now sign in.";
    }
    if (reset === "true") {
      return "Password reset successful! Please sign in with your new password.";
    }
    if (verified === "registered") {
      return "Registration successful! Please sign in to your account.";
    }
    return undefined;
  }
}
