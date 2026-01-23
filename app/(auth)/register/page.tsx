'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  Loader2,
  Bus,
  User,
  Phone,
  MapPin,
  Hash,
  CheckCircle2,
} from 'lucide-react';
import './register.css';

type UserType = 'student' | 'faculty';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  confirmEmail: string;
  mobileNumber: string;
  enrollmentNumber: string;
  city: string;
  userType: UserType;
  password: string;
  confirmPassword: string;
}

export default function RegisterPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    confirmEmail: '',
    mobileNumber: '',
    enrollmentNumber: '',
    city: '',
    userType: 'student',
    password: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const supabase = createClient();

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (error) setError(null);
  };

  // Validation functions
  const validateStep1 = (): boolean => {
    if (!formData.firstName.trim()) {
      setError('First name is required');
      return false;
    }
    if (!formData.lastName.trim()) {
      setError('Last name is required');
      return false;
    }
    if (!formData.email.trim()) {
      setError('Email is required');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      return false;
    }
    if (formData.email !== formData.confirmEmail) {
      setError('Email addresses do not match');
      return false;
    }
    return true;
  };

  const validateStep2 = (): boolean => {
    if (!formData.mobileNumber.trim()) {
      setError('Mobile number is required');
      return false;
    }
    const mobileRegex = /^[6-9]\d{9}$/;
    if (!mobileRegex.test(formData.mobileNumber)) {
      setError('Please enter a valid 10-digit mobile number');
      return false;
    }
    if (formData.userType === 'student' && !formData.enrollmentNumber.trim()) {
      setError('Enrollment number is required for students');
      return false;
    }
    if (!formData.city.trim()) {
      setError('City is required');
      return false;
    }
    return true;
  };

  const validateStep3 = (): boolean => {
    if (!formData.password) {
      setError('Password is required');
      return false;
    }
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long');
      return false;
    }
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      setError('Password must contain uppercase, lowercase, and number');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    return true;
  };

  const handleNext = () => {
    setError(null);
    if (currentStep === 1 && validateStep1()) {
      setCurrentStep(2);
    } else if (currentStep === 2 && validateStep2()) {
      setCurrentStep(3);
    }
  };

  const handleBack = () => {
    setError(null);
    setCurrentStep((prev) => prev - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateStep3()) return;

    setLoading(true);
    setError(null);

    try {
      // 1. Create auth user with email verification
      const { data: authData, error: signUpError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
          data: {
            first_name: formData.firstName,
            last_name: formData.lastName,
          },
        },
      });

      if (signUpError) throw signUpError;

      if (!authData.user) {
        throw new Error('User creation failed');
      }

      // 2. Create profile in database
      const { error: profileError } = await supabase.from('profiles').insert({
        id: authData.user.id,
        email: formData.email,
        first_name: formData.firstName,
        last_name: formData.lastName,
        mobile_number: formData.mobileNumber,
        enrollment_number:
          formData.userType === 'student' ? formData.enrollmentNumber : null,
        city: formData.city,
        user_type: formData.userType,
        email_verified: false,
      });

      if (profileError) {
        console.error('Profile creation error:', profileError);
        // Try to clean up the auth user
        await supabase.auth.admin.deleteUser(authData.user.id);
        throw new Error('Failed to create user profile');
      }

      // Success!
      setSuccess(true);
    } catch (err: any) {
      console.error('Registration error:', err);

      if (err.message.includes('already registered')) {
        setError('This email is already registered. Please login instead.');
      } else if (err.message.includes('Invalid email')) {
        setError('Please enter a valid email address');
      } else {
        setError(err.message || 'An error occurred during registration');
      }
    } finally {
      setLoading(false);
    }
  };

  // Success screen after registration
  if (success) {
    return (
      <div className="register-page">
        <div className="register-success-container">
          <div className="register-success-content">
            <div className="register-success-icon">
              <CheckCircle2 className="w-16 h-16" />
            </div>
            <h1 className="register-success-title">Registration Successful!</h1>
            <p className="register-success-message">
              We've sent a verification email to <strong>{formData.email}</strong>
            </p>
            <p className="register-success-info">
              Please check your inbox and click the verification link to activate your
              account. The link will expire in 24 hours.
            </p>
            <div className="register-success-actions">
              <Link href="/login" className="register-success-btn">
                Go to Login
              </Link>
              <button
                onClick={() => router.push('/')}
                className="register-success-btn-outline"
              >
                Back to Home
              </button>
            </div>
            <p className="register-success-footer">
              Didn't receive the email?{' '}
              <button className="register-resend-link">Resend verification</button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="register-page">
      <div className="register-container">
        {/* Left Side - Branding */}
        <div className="register-branding">
          <div className="register-branding-content">
            <Link href="/" className="register-logo">
              <div className="register-logo-icon">
                <Bus className="w-10 h-10" />
              </div>
              <h1 className="register-logo-text">Capstone Project</h1>
            </Link>

            <h2 className="register-branding-title">Join Campus Transport</h2>

            <p className="register-branding-subtitle">
              Create your account to access digital bus passes, real-time schedules, and
              more.
            </p>

            {/* Progress Steps */}
            <div className="register-steps">
              <div className={`register-step ${currentStep >= 1 ? 'active' : ''}`}>
                <div className="register-step-number">1</div>
                <div className="register-step-info">
                  <div className="register-step-title">Personal Info</div>
                  <div className="register-step-desc">Basic details</div>
                </div>
              </div>
              <div className={`register-step ${currentStep >= 2 ? 'active' : ''}`}>
                <div className="register-step-number">2</div>
                <div className="register-step-info">
                  <div className="register-step-title">Contact Details</div>
                  <div className="register-step-desc">Location & ID</div>
                </div>
              </div>
              <div className={`register-step ${currentStep >= 3 ? 'active' : ''}`}>
                <div className="register-step-number">3</div>
                <div className="register-step-info">
                  <div className="register-step-title">Security</div>
                  <div className="register-step-desc">Create password</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="register-form-section">
          <div className="register-form-container">
            <div className="register-form-header">
              <h2 className="register-form-title">Create Account</h2>
              <p className="register-form-subtitle">
                Step {currentStep} of 3 - Fill in your details
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="register-alert register-alert-error">
                <AlertCircle className="w-5 h-5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="register-form">
              {/* Step 1: Personal Information */}
              {currentStep === 1 && (
                <div className="register-step-content">
                  <div className="register-row">
                    <div className="register-input-group">
                      <label htmlFor="firstName" className="register-label">
                        First Name *
                      </label>
                      <div className="register-input-wrapper">
                        <User className="register-input-icon" />
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          placeholder="John"
                          className="register-input"
                          required
                        />
                      </div>
                    </div>

                    <div className="register-input-group">
                      <label htmlFor="lastName" className="register-label">
                        Last Name *
                      </label>
                      <div className="register-input-wrapper">
                        <User className="register-input-icon" />
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          placeholder="Doe"
                          className="register-input"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="register-input-group">
                    <label htmlFor="email" className="register-label">
                      Email Address *
                    </label>
                    <div className="register-input-wrapper">
                      <Mail className="register-input-icon" />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your.email@university.edu"
                        className="register-input"
                        required
                      />
                    </div>
                  </div>

                  <div className="register-input-group">
                    <label htmlFor="confirmEmail" className="register-label">
                      Confirm Email *
                    </label>
                    <div className="register-input-wrapper">
                      <Mail className="register-input-icon" />
                      <input
                        type="email"
                        id="confirmEmail"
                        name="confirmEmail"
                        value={formData.confirmEmail}
                        onChange={handleInputChange}
                        placeholder="Confirm your email"
                        className="register-input"
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Contact Details */}
              {currentStep === 2 && (
                <div className="register-step-content">
                  <div className="register-input-group">
                    <label htmlFor="mobileNumber" className="register-label">
                      Mobile Number *
                    </label>
                    <div className="register-input-wrapper">
                      <Phone className="register-input-icon" />
                      <input
                        type="tel"
                        id="mobileNumber"
                        name="mobileNumber"
                        value={formData.mobileNumber}
                        onChange={handleInputChange}
                        placeholder="9876543210"
                        className="register-input"
                        maxLength={10}
                        required
                      />
                    </div>
                    <span className="register-input-hint">
                      Enter 10-digit mobile number without country code
                    </span>
                  </div>

                  <div className="register-input-group">
                    <label htmlFor="userType" className="register-label">
                      I am a *
                    </label>
                    <div className="register-input-wrapper">
                      <User className="register-input-icon" />
                      <select
                        id="userType"
                        name="userType"
                        value={formData.userType}
                        onChange={handleInputChange}
                        className="register-input register-select"
                        required
                      >
                        <option value="student">Student</option>
                        <option value="faculty">Faculty</option>
                      </select>
                    </div>
                  </div>

                  {formData.userType === 'student' && (
                    <div className="register-input-group">
                      <label htmlFor="enrollmentNumber" className="register-label">
                        Enrollment Number *
                      </label>
                      <div className="register-input-wrapper">
                        <Hash className="register-input-icon" />
                        <input
                          type="text"
                          id="enrollmentNumber"
                          name="enrollmentNumber"
                          value={formData.enrollmentNumber}
                          onChange={handleInputChange}
                          placeholder="2024CS001"
                          className="register-input"
                          required={formData.userType === 'student'}
                        />
                      </div>
                    </div>
                  )}

                  <div className="register-input-group">
                    <label htmlFor="city" className="register-label">
                      City *
                    </label>
                    <div className="register-input-wrapper">
                      <MapPin className="register-input-icon" />
                      <input
                        type="text"
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        placeholder="Your city"
                        className="register-input"
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Password */}
              {currentStep === 3 && (
                <div className="register-step-content">
                  <div className="register-input-group">
                    <label htmlFor="password" className="register-label">
                      Password *
                    </label>
                    <div className="register-input-wrapper">
                      <Lock className="register-input-icon" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        placeholder="Create a strong password"
                        className="register-input"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="register-password-toggle"
                      >
                        {showPassword ? (
                          <EyeOff className="w-5 h-5" />
                        ) : (
                          <Eye className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                    <span className="register-input-hint">
                      Must be at least 8 characters with uppercase, lowercase, and number
                    </span>
                  </div>

                  <div className="register-input-group">
                    <label htmlFor="confirmPassword" className="register-label">
                      Confirm Password *
                    </label>
                    <div className="register-input-wrapper">
                      <Lock className="register-input-icon" />
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        id="confirmPassword"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        placeholder="Re-enter your password"
                        className="register-input"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="register-password-toggle"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="w-5 h-5" />
                        ) : (
                          <Eye className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="register-terms">
                    <label className="register-checkbox-label">
                      <input type="checkbox" className="register-checkbox" required />
                      <span>
                        I agree to the{' '}
                        <Link href="/terms" className="register-link">
                          Terms of Service
                        </Link>{' '}
                        and{' '}
                        <Link href="/privacy" className="register-link">
                          Privacy Policy
                        </Link>
                      </span>
                    </label>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="register-form-actions">
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="register-btn-outline"
                    disabled={loading}
                  >
                    Back
                  </button>
                )}

                {currentStep < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="register-btn-primary"
                  >
                    Next
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="register-btn-primary"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Creating Account...
                      </>
                    ) : (
                      'Create Account'
                    )}
                  </button>
                )}
              </div>
            </form>

            {/* Sign In Link */}
            <div className="register-divider">
              <span>Already have an account?</span>
            </div>

            <Link href="/login" className="register-signin-link">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}