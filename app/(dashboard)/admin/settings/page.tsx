"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Settings as SettingsIcon,
  Bell,
  Lock,
  Mail,
  Globe,
  Palette,
  Database,
  Eye,
  EyeOff,
  Save,
  RefreshCw,
  Download,
  Upload,
  Trash2,
  Check,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import "../buses/[id]/buses.css";
import "./settings.css";

type SettingsTab =
  | "general"
  | "notifications"
  | "security"
  | "appearance"
  | "data";

interface GeneralSettings {
  organizationName: string;
  currentSemester: string;
  adminEmail: string;
  adminPhone: string;
  address: string;
  timezone: string;
  language: string;
  dateFormat: string;
  currency: string;
}

interface NotificationSettings {
  emailNotifications: boolean;
  smsNotifications: boolean;
  pushNotifications: boolean;
  bookingAlerts: boolean;
  maintenanceAlerts: boolean;
  paymentAlerts: boolean;
  systemUpdates: boolean;
}

interface SecuritySettings {
  twoFactorAuth: boolean;
  sessionTimeout: number;
  passwordExpiry: number;
  loginAttempts: number;
  ipWhitelist: boolean;
}

interface AppearanceSettings {
  theme: "dark" | "light" | "auto";
  primaryColor: string;
  fontSize: "small" | "medium" | "large";
  compactMode: boolean;
  animationsEnabled: boolean;
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("general");
  const [showPassword, setShowPassword] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [savingNow, setSavingNow] = useState(false);

  // General Settings State
  const [generalSettings, setGeneralSettings] = useState<GeneralSettings>({
    organizationName: "Campus Transport Services",
    currentSemester: "Spring 2026",
    adminEmail: "admin@transport.edu",
    adminPhone: "+91 98765 43210",
    address: "Main Campus, University Road, City - 380001",
    timezone: "Asia/Kolkata",
    language: "English",
    dateFormat: "DD/MM/YYYY",
    currency: "INR",
  });

  // Notification Settings State
  const [notificationSettings, setNotificationSettings] =
    useState<NotificationSettings>({
      emailNotifications: true,
      smsNotifications: true,
      pushNotifications: false,
      bookingAlerts: true,
      maintenanceAlerts: true,
      paymentAlerts: true,
      systemUpdates: false,
    });

  // Security Settings State
  const [securitySettings, setSecuritySettings] = useState<SecuritySettings>({
    twoFactorAuth: false,
    sessionTimeout: 30,
    passwordExpiry: 90,
    loginAttempts: 5,
    ipWhitelist: false,
  });

  // Appearance Settings State
  const [appearanceSettings, setAppearanceSettings] =
    useState<AppearanceSettings>({
      theme: "dark",
      primaryColor: "#6366f1",
      fontSize: "medium",
      compactMode: false,
      animationsEnabled: true,
    });

  // ── Fetch settings from DB on mount ──────────────────────────────────────
  const loadSettings = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/settings");
      const json = await res.json();
      if (!json.success) return;
      const d = json.data;
      if (d) {
        setGeneralSettings({
          organizationName: d.organizationName ?? "Campus Transport Services",
          currentSemester: d.currentSemester ?? "Spring 2026",
          adminEmail: d.adminEmail ?? "admin@transport.edu",
          adminPhone: d.adminPhone ?? "+91 98765 43210",
          address: d.address ?? "",
          timezone: d.timezone ?? "Asia/Kolkata",
          language: d.language ?? "English",
          dateFormat: d.dateFormat ?? "DD/MM/YYYY",
          currency: d.currency ?? "INR",
        });
        if (d.notifications) setNotificationSettings(d.notifications);
        if (d.security) setSecuritySettings(d.security);
        if (d.appearance) setAppearanceSettings(d.appearance);
      }
    } catch { /* silently fail */ }
  }, []);

  useEffect(() => { loadSettings(); }, [loadSettings]);

  const tabs = [
    { id: "general", label: "General", icon: SettingsIcon },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Lock },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "data", label: "Data & Backup", icon: Database },
  ];

  const handleSaveSettings = async () => {
    setSavingNow(true);
    setSaveError(false);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...generalSettings,
          notifications: notificationSettings,
          security: securitySettings,
          appearance: appearanceSettings,
        }),
      });
      const json = await res.json();
      if (json.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        setSaveError(true);
        setTimeout(() => setSaveError(false), 4000);
      }
    } catch {
      setSaveError(true);
      setTimeout(() => setSaveError(false), 4000);
    } finally {
      setSavingNow(false);
    }
  };

  const handleExportData = async () => {
    try {
      const res = await fetch("/api/admin/export");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `btmp_export_${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      alert("Failed to export data.");
    }
  };

  const handleImportData = () => {
    alert("Import data dialog would open here.");
  };

  const handleResetSettings = async () => {
    if (!confirm("Are you sure you want to reset all settings to default?")) return;
    try {
      await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          organizationName: "Campus Transport Services",
          currentSemester: "Spring 2026",
          adminEmail: "admin@transport.edu",
          adminPhone: "+91 98765 43210",
          address: "Main Campus, University Road, City - 380001",
          timezone: "Asia/Kolkata",
          language: "English",
          dateFormat: "DD/MM/YYYY",
          currency: "INR",
          notifications: {
            emailNotifications: true,
            smsNotifications: true,
            pushNotifications: false,
            bookingAlerts: true,
            maintenanceAlerts: true,
            paymentAlerts: true,
            systemUpdates: false,
          },
          security: {
            twoFactorAuth: false,
            sessionTimeout: 30,
            passwordExpiry: 90,
            loginAttempts: 5,
            ipWhitelist: false,
          },
          appearance: {
            theme: "dark",
            primaryColor: "#6366f1",
            fontSize: "medium",
            compactMode: false,
            animationsEnabled: true,
          },
        }),
      });
      await loadSettings();
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch {
      alert("Failed to reset settings.");
    }
  };

  const renderGeneralSettings = () => (
    <div className="settings-content">
      <div className="settings-header">
        <h2 className="settings-title">General Settings</h2>
        <p className="settings-subtitle">
          Manage your organization's basic information and preferences
        </p>
      </div>

      <div className="settings-section">
        <h3 className="section-title">Organization Information</h3>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Organization Name *</label>
            <input
              type="text"
              className="form-input"
              value={generalSettings.organizationName}
              onChange={(e) =>
                setGeneralSettings({
                  ...generalSettings,
                  organizationName: e.target.value,
                })
              }
            />
          </div>
          <div className="form-group">
            <label className="form-label">Current Semester</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. Spring 2026"
              value={generalSettings.currentSemester}
              onChange={(e) =>
                setGeneralSettings({
                  ...generalSettings,
                  currentSemester: e.target.value,
                })
              }
            />
          </div>
          <div className="form-group">
            <label className="form-label">Admin Email *</label>
            <div className="input-with-icon">
              <Mail className="input-icon" />
              <input
                type="email"
                className="form-input"
                value={generalSettings.adminEmail}
                onChange={(e) =>
                  setGeneralSettings({
                    ...generalSettings,
                    adminEmail: e.target.value,
                  })
                }
              />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Contact Phone</label>
            <input
              type="tel"
              className="form-input"
              value={generalSettings.adminPhone}
              onChange={(e) =>
                setGeneralSettings({
                  ...generalSettings,
                  adminPhone: e.target.value,
                })
              }
            />
          </div>
          <div className="form-group form-group-full">
            <label className="form-label">Address</label>
            <textarea
              className="form-input form-textarea"
              rows={3}
              value={generalSettings.address}
              onChange={(e) =>
                setGeneralSettings({
                  ...generalSettings,
                  address: e.target.value,
                })
              }
            />
          </div>
        </div>
      </div>

      <div className="settings-section">
        <h3 className="section-title">Regional Settings</h3>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Timezone</label>
            <div className="input-with-icon">
              <Globe className="input-icon" />
              <select
                className="form-input"
                value={generalSettings.timezone}
                onChange={(e) =>
                  setGeneralSettings({
                    ...generalSettings,
                    timezone: e.target.value,
                  })
                }
              >
                <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                <option value="America/New_York">America/New_York (EST)</option>
                <option value="Europe/London">Europe/London (GMT)</option>
                <option value="Asia/Dubai">Asia/Dubai (GST)</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Language</label>
            <select
              className="form-input"
              value={generalSettings.language}
              onChange={(e) =>
                setGeneralSettings({
                  ...generalSettings,
                  language: e.target.value,
                })
              }
            >
              <option value="English">English</option>
              <option value="Hindi">हिन्दी (Hindi)</option>
              <option value="Gujarati">ગુજરાતી (Gujarati)</option>
              <option value="Spanish">Español (Spanish)</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Date Format</label>
            <select
              className="form-input"
              value={generalSettings.dateFormat}
              onChange={(e) =>
                setGeneralSettings({
                  ...generalSettings,
                  dateFormat: e.target.value,
                })
              }
            >
              <option value="DD/MM/YYYY">DD/MM/YYYY</option>
              <option value="MM/DD/YYYY">MM/DD/YYYY</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Currency</label>
            <select
              className="form-input"
              value={generalSettings.currency}
              onChange={(e) =>
                setGeneralSettings({
                  ...generalSettings,
                  currency: e.target.value,
                })
              }
            >
              <option value="INR">₹ Indian Rupee (INR)</option>
              <option value="USD">$ US Dollar (USD)</option>
              <option value="EUR">€ Euro (EUR)</option>
              <option value="GBP">£ British Pound (GBP)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="settings-content">
      <div className="settings-header">
        <h2 className="settings-title">Notification Settings</h2>
        <p className="settings-subtitle">
          Configure how you receive alerts and updates
        </p>
      </div>

      <div className="settings-section">
        <h3 className="section-title">Notification Channels</h3>
        <div className="toggle-list">
          <div className="toggle-item">
            <div className="toggle-info">
              <div className="toggle-label">Email Notifications</div>
              <div className="toggle-description">Receive alerts via email</div>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={notificationSettings.emailNotifications}
                onChange={(e) =>
                  setNotificationSettings({
                    ...notificationSettings,
                    emailNotifications: e.target.checked,
                  })
                }
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="toggle-item">
            <div className="toggle-info">
              <div className="toggle-label">SMS Notifications</div>
              <div className="toggle-description">Get text message alerts</div>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={notificationSettings.smsNotifications}
                onChange={(e) =>
                  setNotificationSettings({
                    ...notificationSettings,
                    smsNotifications: e.target.checked,
                  })
                }
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="toggle-item">
            <div className="toggle-info">
              <div className="toggle-label">Push Notifications</div>
              <div className="toggle-description">
                Browser and app notifications
              </div>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={notificationSettings.pushNotifications}
                onChange={(e) =>
                  setNotificationSettings({
                    ...notificationSettings,
                    pushNotifications: e.target.checked,
                  })
                }
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <h3 className="section-title">Alert Types</h3>
        <div className="toggle-list">
          <div className="toggle-item">
            <div className="toggle-info">
              <div className="toggle-label">Booking Alerts</div>
              <div className="toggle-description">
                New bookings and cancellations
              </div>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={notificationSettings.bookingAlerts}
                onChange={(e) =>
                  setNotificationSettings({
                    ...notificationSettings,
                    bookingAlerts: e.target.checked,
                  })
                }
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="toggle-item">
            <div className="toggle-info">
              <div className="toggle-label">Maintenance Alerts</div>
              <div className="toggle-description">
                Bus maintenance reminders
              </div>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={notificationSettings.maintenanceAlerts}
                onChange={(e) =>
                  setNotificationSettings({
                    ...notificationSettings,
                    maintenanceAlerts: e.target.checked,
                  })
                }
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="toggle-item">
            <div className="toggle-info">
              <div className="toggle-label">Payment Alerts</div>
              <div className="toggle-description">
                Payment confirmations and failures
              </div>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={notificationSettings.paymentAlerts}
                onChange={(e) =>
                  setNotificationSettings({
                    ...notificationSettings,
                    paymentAlerts: e.target.checked,
                  })
                }
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="toggle-item">
            <div className="toggle-info">
              <div className="toggle-label">System Updates</div>
              <div className="toggle-description">
                Software updates and announcements
              </div>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={notificationSettings.systemUpdates}
                onChange={(e) =>
                  setNotificationSettings({
                    ...notificationSettings,
                    systemUpdates: e.target.checked,
                  })
                }
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="settings-content">
      <div className="settings-header">
        <h2 className="settings-title">Security Settings</h2>
        <p className="settings-subtitle">
          Protect your account and manage access controls
        </p>
      </div>

      <div className="settings-section">
        <h3 className="section-title">Authentication</h3>
        <div className="toggle-list">
          <div className="toggle-item">
            <div className="toggle-info">
              <div className="toggle-label">Two-Factor Authentication</div>
              <div className="toggle-description">
                Add an extra layer of security to your account
              </div>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={securitySettings.twoFactorAuth}
                onChange={(e) =>
                  setSecuritySettings({
                    ...securitySettings,
                    twoFactorAuth: e.target.checked,
                  })
                }
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="toggle-item">
            <div className="toggle-info">
              <div className="toggle-label">IP Whitelist</div>
              <div className="toggle-description">
                Restrict access to specific IP addresses
              </div>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={securitySettings.ipWhitelist}
                onChange={(e) =>
                  setSecuritySettings({
                    ...securitySettings,
                    ipWhitelist: e.target.checked,
                  })
                }
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <h3 className="section-title">Security Policies</h3>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Session Timeout (minutes)</label>
            <input
              type="number"
              className="form-input"
              value={securitySettings.sessionTimeout}
              onChange={(e) =>
                setSecuritySettings({
                  ...securitySettings,
                  sessionTimeout: parseInt(e.target.value),
                })
              }
              min="5"
              max="120"
            />
            <span className="form-hint">
              Automatically logout after inactivity
            </span>
          </div>

          <div className="form-group">
            <label className="form-label">Password Expiry (days)</label>
            <input
              type="number"
              className="form-input"
              value={securitySettings.passwordExpiry}
              onChange={(e) =>
                setSecuritySettings({
                  ...securitySettings,
                  passwordExpiry: parseInt(e.target.value),
                })
              }
              min="30"
              max="365"
            />
            <span className="form-hint">
              Force password change after this period
            </span>
          </div>

          <div className="form-group">
            <label className="form-label">Max Login Attempts</label>
            <input
              type="number"
              className="form-input"
              value={securitySettings.loginAttempts}
              onChange={(e) =>
                setSecuritySettings({
                  ...securitySettings,
                  loginAttempts: parseInt(e.target.value),
                })
              }
              min="3"
              max="10"
            />
            <span className="form-hint">
              Account locked after failed attempts
            </span>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <h3 className="section-title">Change Password</h3>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Current Password</label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                className="form-input"
                placeholder="Enter current password"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">New Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="Enter new password"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Confirm New Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="Confirm new password"
            />
          </div>
        </div>

        <button className="btn-secondary" style={{ marginTop: "1rem" }}>
          <Lock className="w-4 h-4" />
          Update Password
        </button>
      </div>
    </div>
  );

  const renderAppearanceSettings = () => (
    <div className="settings-content">
      <div className="settings-header">
        <h2 className="settings-title">Appearance Settings</h2>
        <p className="settings-subtitle">
          Customize the look and feel of your dashboard
        </p>
      </div>

      <div className="settings-section">
        <h3 className="section-title">Theme</h3>
        <div className="theme-options">
          <div
            className={`theme-card ${appearanceSettings.theme === "dark" ? "theme-card-active" : ""}`}
            onClick={() =>
              setAppearanceSettings({ ...appearanceSettings, theme: "dark" })
            }
          >
            <div className="theme-preview theme-preview-dark"></div>
            <div className="theme-name">Dark</div>
            {appearanceSettings.theme === "dark" && (
              <CheckCircle2 className="theme-check" />
            )}
          </div>

          <div
            className={`theme-card ${appearanceSettings.theme === "light" ? "theme-card-active" : ""}`}
            onClick={() =>
              setAppearanceSettings({ ...appearanceSettings, theme: "light" })
            }
          >
            <div className="theme-preview theme-preview-light"></div>
            <div className="theme-name">Light</div>
            {appearanceSettings.theme === "light" && (
              <CheckCircle2 className="theme-check" />
            )}
          </div>

          <div
            className={`theme-card ${appearanceSettings.theme === "auto" ? "theme-card-active" : ""}`}
            onClick={() =>
              setAppearanceSettings({ ...appearanceSettings, theme: "auto" })
            }
          >
            <div className="theme-preview theme-preview-auto"></div>
            <div className="theme-name">Auto</div>
            {appearanceSettings.theme === "auto" && (
              <CheckCircle2 className="theme-check" />
            )}
          </div>
        </div>
      </div>

      <div className="settings-section">
        <h3 className="section-title">Display Options</h3>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Font Size</label>
            <select
              className="form-input"
              value={appearanceSettings.fontSize}
              onChange={(e) =>
                setAppearanceSettings({
                  ...appearanceSettings,
                  fontSize: e.target.value as any,
                })
              }
            >
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Primary Color</label>
            <div className="color-picker-wrapper">
              <input
                type="color"
                className="color-picker"
                value={appearanceSettings.primaryColor}
                onChange={(e) =>
                  setAppearanceSettings({
                    ...appearanceSettings,
                    primaryColor: e.target.value,
                  })
                }
              />
              <input
                type="text"
                className="form-input"
                value={appearanceSettings.primaryColor}
                onChange={(e) =>
                  setAppearanceSettings({
                    ...appearanceSettings,
                    primaryColor: e.target.value,
                  })
                }
              />
            </div>
          </div>
        </div>

        <div className="toggle-list" style={{ marginTop: "1.5rem" }}>
          <div className="toggle-item">
            <div className="toggle-info">
              <div className="toggle-label">Compact Mode</div>
              <div className="toggle-description">
                Reduce spacing for more content
              </div>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={appearanceSettings.compactMode}
                onChange={(e) =>
                  setAppearanceSettings({
                    ...appearanceSettings,
                    compactMode: e.target.checked,
                  })
                }
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="toggle-item">
            <div className="toggle-info">
              <div className="toggle-label">Enable Animations</div>
              <div className="toggle-description">
                Smooth transitions and effects
              </div>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={appearanceSettings.animationsEnabled}
                onChange={(e) =>
                  setAppearanceSettings({
                    ...appearanceSettings,
                    animationsEnabled: e.target.checked,
                  })
                }
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDataSettings = () => (
    <div className="settings-content">
      <div className="settings-header">
        <h2 className="settings-title">Data & Backup</h2>
        <p className="settings-subtitle">
          Manage your data, backups, and system maintenance
        </p>
      </div>

      <div className="settings-section">
        <h3 className="section-title">Data Management</h3>
        <div className="action-cards-grid">
          <div className="action-card-setting">
            <div
              className="action-card-icon"
              style={{
                background: "rgba(59, 130, 246, 0.1)",
                color: "#3b82f6",
              }}
            >
              <Download className="w-6 h-6" />
            </div>
            <div className="action-card-content">
              <div className="action-card-title">Export Data</div>
              <div className="action-card-description">
                Download all your data as JSON or CSV
              </div>
            </div>
            <button className="btn-secondary" onClick={handleExportData}>
              Export
            </button>
          </div>

          <div className="action-card-setting">
            <div
              className="action-card-icon"
              style={{
                background: "rgba(16, 185, 129, 0.1)",
                color: "#10b981",
              }}
            >
              <Upload className="w-6 h-6" />
            </div>
            <div className="action-card-content">
              <div className="action-card-title">Import Data</div>
              <div className="action-card-description">
                Upload data from external sources
              </div>
            </div>
            <button className="btn-secondary" onClick={handleImportData}>
              Import
            </button>
          </div>

          <div className="action-card-setting">
            <div
              className="action-card-icon"
              style={{
                background: "rgba(168, 85, 247, 0.1)",
                color: "#a855f7",
              }}
            >
              <Database className="w-6 h-6" />
            </div>
            <div className="action-card-content">
              <div className="action-card-title">Create Backup</div>
              <div className="action-card-description">
                Manual backup of all system data
              </div>
            </div>
            <button className="btn-secondary">Backup Now</button>
          </div>

          <div className="action-card-setting">
            <div
              className="action-card-icon"
              style={{
                background: "rgba(245, 158, 11, 0.1)",
                color: "#f59e0b",
              }}
            >
              <RefreshCw className="w-6 h-6" />
            </div>
            <div className="action-card-content">
              <div className="action-card-title">Reset Settings</div>
              <div className="action-card-description">
                Restore default configuration
              </div>
            </div>
            <button className="btn-secondary" onClick={handleResetSettings}>
              Reset
            </button>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <h3 className="section-title">Automatic Backups</h3>
        <div className="backup-schedule">
          <div className="backup-info">
            <div className="backup-status">
              <CheckCircle2 className="w-5 h-5" style={{ color: "#10b981" }} />
              <span>Last backup: 2 hours ago</span>
            </div>
            <div className="backup-schedule-text">
              Backups run daily at 2:00 AM IST
            </div>
          </div>
          <button className="btn-secondary">Configure Schedule</button>
        </div>
      </div>

      <div className="settings-section danger-zone">
        <h3 className="section-title">Danger Zone</h3>
        <div className="danger-card">
          <div className="danger-content">
            <div className="danger-title">
              <AlertCircle className="w-5 h-5" />
              Delete All Data
            </div>
            <div className="danger-description">
              Permanently delete all buses, routes, bookings, and user data.
              This action cannot be undone.
            </div>
          </div>
          <button className="btn-danger">
            <Trash2 className="w-4 h-4" />
            Delete
          </button>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case "general":
        return renderGeneralSettings();
      case "notifications":
        return renderNotificationSettings();
      case "security":
        return renderSecuritySettings();
      case "appearance":
        return renderAppearanceSettings();
      case "data":
        return renderDataSettings();
      default:
        return renderGeneralSettings();
    }
  };

  return (
    <div className="settings-page px-8 py-8">
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">
            Manage your system configuration and preferences
          </p>
        </div>
        <button
          className={`btn-primary ${saveSuccess ? "btn-success" : ""} ${saveError ? "btn-danger" : ""}`}
          onClick={handleSaveSettings}
          disabled={savingNow}
        >
          {saveSuccess ? (
            <>
              <Check className="w-5 h-5" />
              Saved!
            </>
          ) : (
            <>
              <Save className="w-5 h-5" />
              Save Changes
            </>
          )}
        </button>
      </div>

      <div className="settings-layout">
        {/* Settings Sidebar */}
        <div className="settings-sidebar">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as SettingsTab)}
                className={`settings-tab ${activeTab === tab.id ? "settings-tab-active" : ""}`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Settings Content */}
        <div className="settings-main">{renderTabContent()}</div>
      </div>
    </div>
  );
}
