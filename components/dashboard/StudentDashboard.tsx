"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  User,
  Calendar,
  Ticket,
  MapPin,
  Settings,
  HelpCircle,
  Search,
  LogOut,
  Bus,
  TrendingUp,
  CheckCircle,
  Info,
  CreditCard,
  Download,
  Eye,
  ChevronRight,
  Phone,
  Mail,
  Route as RouteIcon,
  FileText,
  ScanLine,
  Camera,
  XCircle,
  CheckCircle2,
  Loader2,
  Menu,
  X,
} from "lucide-react";

interface Bus {
  _id: string;
  busNumber: string;
  routeName: string;
  nextStop: string;
  status: string;
  estimatedTime: string;
  routeId: string;
}

interface Route {
  _id: string;
  routeNumber: string;
  routeName: string;
  description: string;
  color: string;
}

interface Schedule {
  _id: string;
  departureTime: string;
  routeName: string;
  stopsDescription: string;
  status: string;
  routeId: string;
}

interface Student {
  _id: string;
  firstName: string;
  lastName: string;
  enrollmentNumber: string;
  email?: string;
  mobileNumber: string;
  city: string;
  department?: string;
  address?: string;
  emailAlerts?: boolean;
  darkMode?: boolean;
}

interface BusPass {
  _id: string;
  passNumber: string;
  validFrom: string;
  validUntil: string;
  status: string;
  passType: string;
  routeAccess: string;
  totalTrips: number;
}

interface StudentDashboardProps {
  initialTab?: string;
  initialSearchQuery?: string;
  /** Server-fetched student profile (from SSR page.tsx) */
  initialStudent?: Student | null;
  /** Server-fetched bus pass (from SSR page.tsx) */
  initialBusPass?: BusPass | null;
}

export default function StudentDashboard({
  initialTab = "dashboard",
  initialSearchQuery = "",
  initialStudent = null,
  initialBusPass = null,
}: StudentDashboardProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(initialTab);
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [emailAlerts, setEmailAlerts] = useState(initialStudent?.emailAlerts ?? true);
  const [darkMode, setDarkMode] = useState(initialStudent?.darkMode ?? true);
  const [selectedFaq, setSelectedFaq] = useState<number | null>(null);

  const [buses, setBuses] = useState<Bus[]>([]);
  const [routes, setRoutes] = useState<Route[]>([]);
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  // Student & busPass are pre-loaded from the server (SSR) — no client fetch needed
  const [student, setStudent] = useState<Student | null>(initialStudent);
  const [busPass, setBusPass] = useState<BusPass | null>(initialBusPass);
  const [loading, setLoading] = useState(true);
  const [currentSemester, setCurrentSemester] = useState("Spring 2026");
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [settingsSaved, setSettingsSaved] = useState(false);

  // QR Scanner state
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState<{ success: boolean; message: string } | null>(null);
  const [scanProcessing, setScanProcessing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const scanIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Mobile menu state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Type definition for BarcodeDetector API
  interface BarcodeDetectorConstructor {
    new (options: { formats: string[] }): {
      detect(source: HTMLVideoElement): Promise<Array<{ rawValue: string }>>;
    };
  }

  useEffect(() => {
    fetchAllData();
    fetchSemester();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchSemester = async () => {
    try {
      const res = await fetch("/api/admin/settings");
      const json = await res.json();
      if (json.success && json.data?.currentSemester) {
        setCurrentSemester(json.data.currentSemester);
      }
    } catch { /* silently ignore */ }
  };

  const fetchAllData = async () => {
    setLoading(true);
    try {
      // Student profile & bus pass come from SSR (initialStudent / initialBusPass props).
      // Only fetch real-time data client-side.
      await Promise.all([
        fetchBuses(),
        fetchRoutes(),
        fetchSchedules(),
      ]);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchBuses = async () => {
    try {
      const response = await fetch("/api/buses?status=active&limit=4");
      const result = await response.json();

      if (result.success) {
        setBuses(result.data);
      }
    } catch (error) {
      console.error("Error fetching buses:", error);
    }
  };

  const fetchRoutes = async () => {
    try {
      const response = await fetch("/api/routes?active=true");
      const result = await response.json();

      if (result.success) {
        setRoutes(result.data);
      }
    } catch (error) {
      console.error("Error fetching routes:", error);
    }
  };

  const fetchSchedules = async () => {
    try {
      const response = await fetch("/api/schedules?limit=5");
      const result = await response.json();

      if (result.success) {
        setSchedules(result.data);
      }
    } catch (error) {
      console.error("Error fetching schedules:", error);
    }
  };

  const _fetchStudentData = async () => {
    try {
      const response = await fetch("/api/student/profile");
      const result = await response.json();

      if (result.success) {
        setStudent(result.data);
      }
    } catch (error) {
      console.error("Error fetching student data:", error);
    }
  };

  const _fetchBusPass = async () => {
    try {
      const response = await fetch("/api/student/bus-pass");
      const result = await response.json();

      if (result.success) {
        setBusPass(result.data);
      }
    } catch (error) {
      console.error("Error fetching bus pass:", error);
    }
  };

  const handleLogout = async () => {
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      if (response.ok) {
        router.push("/login");
      }
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const handleSaveStudentSettings = async () => {
    setSettingsSaving(true);
    setSettingsSaved(false);
    try {
      const res = await fetch("/api/student/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emailAlerts, darkMode }),
      });
      const json = await res.json();
      if (json.success) {
        setSettingsSaved(true);
        setTimeout(() => setSettingsSaved(false), 3000);
      }
    } catch { /* silently ignore */ } finally {
      setSettingsSaving(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    try {
      const response = await fetch("/api/student/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: formData.get("firstName"),
          lastName: formData.get("lastName"),
          mobileNumber: formData.get("mobileNumber"),
          city: formData.get("city"),
          department: formData.get("department"),
          address: formData.get("address"),
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStudent(result.data);
        alert("Profile updated successfully!");
      } else {
        alert("Failed to update profile");
      }
    } catch (error) {
      console.error("Update profile error:", error);
      alert("An error occurred while updating profile");
    }
  };

  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard className="w-5 h-5" />,
    },
    {
      id: "profile",
      label: "Your Profile",
      icon: <User className="w-5 h-5" />,
    },
    {
      id: "schedule",
      label: "Bus Schedule",
      icon: <Calendar className="w-5 h-5" />,
    },
    { id: "pass", label: "Bus Pass", icon: <Ticket className="w-5 h-5" /> },
    { id: "routes", label: "Routes", icon: <MapPin className="w-5 h-5" /> },
    {
      id: "scan-qr",
      label: "Scan QR",
      icon: <ScanLine className="w-5 h-5" />,
    },

    {
      id: "settings",
      label: "Settings",
      icon: <Settings className="w-5 h-5" />,
    },
    {
      id: "help",
      label: "Help & Support",
      icon: <HelpCircle className="w-5 h-5" />,
    },
  ];

  const handleMobileNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  const stats = [
    {
      label: "Active Routes",
      value: routes.length.toString(),
      icon: <MapPin className="w-6 h-6" />,
      color: "#3b82f6",
    },
    {
      label: "Buses Running",
      value: buses.length.toString(),
      icon: <Bus className="w-6 h-6" />,
      color: "#a855f7",
    },
    {
      label: "Pass Status",
      value: busPass?.status || "Inactive",
      icon: <CheckCircle className="w-6 h-6" />,
      highlight: busPass?.status === "active",
      color: "#10b981",
    },
    {
      label: "Total Trips",
      value: busPass?.totalTrips?.toString() || "0",
      icon: <TrendingUp className="w-6 h-6" />,
      color: "#f59e0b",
    },
  ];

  const helpCards = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Call Support",
      description: "Speak with our support team",
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Us",
      description: "Send us your questions",
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Documentation",
      description: "Browse our guides",
    },
    {
      icon: <Info className="w-6 h-6" />,
      title: "FAQ",
      description: "Find quick answers",
    },
  ];

  const faqs = [
    {
      question: "How do I renew my bus pass?",
      answer:
        "You can renew your bus pass online through the student portal or visit the transport office in the Admin Building. Renewal should be done at least 7 days before expiration.",
    },
    {
      question: "Can I change my route preference?",
      answer:
        "Yes, route preferences can be changed once per semester. Submit a request through Settings → Route Preferences. Changes take effect within 3 business days.",
    },
    {
      question: "How do I report a lost pass?",
      answer:
        "Report lost passes immediately through the app or contact support. A replacement pass costs $15 and will be issued within 24 hours.",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "on time":
      case "active":
        return "#10b981";
      case "delayed":
        return "#ef4444";
      case "cancelled":
        return "#94a3b8";
      default:
        return "#6366f1";
    }
  };

  const _formatTime = (time: string) => {
    const date = new Date(time);
    return date.toLocaleTimeString("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-IN", {
      timeZone: "Asia/Kolkata",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getFullName = () => {
    if (!student) return "Student";
    return `${student.firstName} ${student.lastName}`;
  };

  const renderDashboard = () => (
    <div className="dashboard-content">
      <div className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">Current Semester: {currentSemester}</div>
          <h1 className="hero-title">
            Ready for your next trip, {student?.firstName || "Student"}?
          </h1>
          <p className="hero-subtitle">
            Your pass{" "}
            {busPass
              ? `expires on ${formatDate(busPass.validUntil)}`
              : "is not active"}
          </p>
          <div className="hero-actions">
            <button
              className="btn-primary"
              onClick={() => setActiveTab("schedule")}
            >
              View Schedule
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="bus-illustration">
            <Bus className="bus-icon" />
          </div>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className={`stat-card ${stat.highlight ? "stat-card-highlight" : ""}`}
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            <div
              className="stat-icon"
              style={{ backgroundColor: `${stat.color}20` }}
            >
              <div style={{ color: stat.color }}>{stat.icon}</div>
            </div>
            <div className="stat-content">
              <div className="stat-label">{stat.label}</div>
              <div className="stat-value">{stat.value}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="dashboard-content">
      <div className="card profile-card">
        <h2 className="profile-heading">Your Profile</h2>
        <form onSubmit={handleUpdateProfile}>
          <div className="profile-grid">
            <div className="profile-avatar-section">
              <div className="profile-avatar">
                <User style={{ width: "64px", height: "64px" }} />
              </div>
              <button type="button" className="btn-outline">
                Change Photo
              </button>
            </div>
            <div className="profile-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    defaultValue={student?.firstName || ""}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    defaultValue={student?.lastName || ""}
                    className="form-input"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Enrollment Number</label>
                  <input
                    type="text"
                    defaultValue={student?.enrollmentNumber || ""}
                    className="form-input"
                    disabled
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    name="mobileNumber"
                    defaultValue={student?.mobileNumber || ""}
                    className="form-input"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Department</label>
                  <input
                    type="text"
                    name="department"
                    defaultValue={student?.department || ""}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">City</label>
                  <input
                    type="text"
                    name="city"
                    defaultValue={student?.city || ""}
                    className="form-input"
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Home Address</label>
                <input
                  type="text"
                  name="address"
                  defaultValue={student?.address || ""}
                  className="form-input"
                />
              </div>
              <button type="submit" className="btn-primary btn-full">
                Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );

  const renderSchedule = () => (
    <div className="dashboard-content">
      <div className="card">
        <h2 className="page-heading">Bus Schedule</h2>
        <p className="page-description">
          View all bus timings and routes for your daily commute
        </p>

        <div className="schedule-grid">
          {loading ? (
            <div
              style={{ textAlign: "center", padding: "2rem", color: "#94a3b8" }}
            >
              Loading schedules...
            </div>
          ) : schedules.length > 0 ? (
            schedules.map((schedule) => {
              const time = new Date(schedule.departureTime);
              const hour = time
                .toLocaleTimeString("en-IN", {
                  timeZone: "Asia/Kolkata",
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: false,
                })
                .split(":")[0];
              const minute = time
                .toLocaleTimeString("en-IN", {
                  timeZone: "Asia/Kolkata",
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: false,
                })
                .split(":")[1];
              const period = parseInt(hour) >= 12 ? "PM" : "AM";
              const displayHour =
                parseInt(hour) > 12 ? parseInt(hour) - 12 : hour;

              return (
                <div key={schedule._id} className="schedule-item">
                  <div className="schedule-time">
                    <div className="schedule-hour">
                      {displayHour}:{minute}
                    </div>
                    <div className="schedule-period">{period}</div>
                  </div>
                  <div className="schedule-details">
                    <div className="schedule-route-name">
                      {schedule.routeName}
                    </div>
                    <div className="schedule-stops">
                      <RouteIcon className="w-4 h-4" />
                      {schedule.stopsDescription}
                    </div>
                  </div>
                  <div
                    className="schedule-badge"
                    style={{
                      color: getStatusColor(schedule.status),
                      backgroundColor: `${getStatusColor(schedule.status)}15`,
                    }}
                  >
                    {schedule.status}
                  </div>
                  <button className="btn-outline">
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              );
            })
          ) : (
            <div
              style={{ textAlign: "center", padding: "2rem", color: "#94a3b8" }}
            >
              No schedules available
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderPass = () => (
    <div className="dashboard-content">
      <div className="pass-container">
        <div className="pass-card">
          <div className="pass-header">
            <div>
              <div className="pass-type">
                {busPass?.passType?.toUpperCase() || "BUS PASS"}
              </div>
              <div
                style={{
                  fontSize: "0.75rem",
                  opacity: 0.8,
                  marginTop: "0.25rem",
                }}
              >
                {currentSemester}
              </div>
            </div>
            <div className="pass-status">
              <CheckCircle
                className="w-4 h-4"
                style={{ display: "inline", marginRight: "0.5rem" }}
              />
              {busPass?.status || "Inactive"}
            </div>
          </div>

          <div className="pass-student-info">
            <div className="pass-student-name">{getFullName()}</div>
            <div className="pass-student-id">
              ID: {student?.enrollmentNumber || "N/A"}
            </div>
          </div>

          <div className="pass-details">
            <div className="pass-detail">
              <div className="pass-detail-label">Valid From</div>
              <div className="pass-detail-value">
                {busPass ? formatDate(busPass.validFrom) : "N/A"}
              </div>
            </div>
            <div className="pass-detail">
              <div className="pass-detail-label">Valid Until</div>
              <div className="pass-detail-value">
                {busPass ? formatDate(busPass.validUntil) : "N/A"}
              </div>
            </div>
            <div className="pass-detail">
              <div className="pass-detail-label">Route Access</div>
              <div className="pass-detail-value">
                {busPass?.routeAccess || "N/A"}
              </div>
            </div>
            <div className="pass-detail">
              <div className="pass-detail-label">Pass Number</div>
              <div className="pass-detail-value">
                {busPass?.passNumber || "N/A"}
              </div>
            </div>
          </div>
        </div>

        <div className="pass-actions">
          <button className="btn-primary">
            <Download
              className="w-5 h-5"
              style={{ display: "inline", marginRight: "0.5rem" }}
            />
            Download Pass
          </button>
          <button className="btn-outline">
            <CreditCard
              className="w-5 h-5"
              style={{ display: "inline", marginRight: "0.5rem" }}
            />
            Renew Pass
          </button>
        </div>

        <div className="card" style={{ marginTop: "2rem" }}>
          <h3 className="card-title" style={{ marginBottom: "1rem" }}>
            Pass Information
          </h3>
          <div style={{ color: "#94a3b8", lineHeight: "1.6" }}>
            <p style={{ marginBottom: "1rem" }}>
              Your bus pass provides unlimited access to all university bus
              routes during the semester. Keep your digital pass accessible on
              your phone for quick verification.
            </p>
            <p style={{ marginBottom: "1rem" }}>
              Pass expires on {busPass ? formatDate(busPass.validUntil) : "N/A"}
              . Renewal will be available 14 days before expiration.
            </p>
            <p>
              For lost or damaged passes, contact the transport office
              immediately to request a replacement.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderRoutes = () => (
    <div className="dashboard-content">
      <div className="card">
        <h2 className="page-heading">All Routes</h2>
        <p className="page-description">
          Explore all available bus routes and their schedules
        </p>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "2rem", color: "#94a3b8" }}>
          Loading routes...
        </div>
      ) : routes.length > 0 ? (
        routes.map((route) => (
          <div key={route._id} className="route-card">
            <div className="route-header">
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                    marginBottom: "0.5rem",
                  }}
                >
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "10px",
                      background: route.color || "#6366f1",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "800",
                      fontSize: "1rem",
                      color: "#fff",
                    }}
                  >
                    {route.routeNumber}
                  </div>
                  <div>
                    <div className="route-name">{route.routeName}</div>
                    <div className="route-description">{route.description}</div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        ))
      ) : (
        <div style={{ textAlign: "center", padding: "2rem", color: "#94a3b8" }}>
          No routes available
        </div>
      )}
    </div>
  );

  const renderSettings = () => (
    <div className="dashboard-content">
      <div className="card">
        <h2 className="page-heading">Settings</h2>
        <p className="page-description">
          Manage your preferences and account settings
        </p>

        <div className="settings-section">
          <div className="settings-item">
            <div className="settings-item-content">
              <div className="settings-item-title">Email Alerts</div>
              <div className="settings-item-description">
                Get important updates via email
              </div>
            </div>
            <div
              className={`toggle-switch ${emailAlerts ? "active" : ""}`}
              onClick={() => setEmailAlerts(!emailAlerts)}
            >
              <div className="toggle-slider"></div>
            </div>
          </div>
        </div>

        <div className="settings-section">
          <h3 className="settings-title">Appearance</h3>

          <div className="settings-item">
            <div className="settings-item-content">
              <div className="settings-item-title">Dark Mode</div>
              <div className="settings-item-description">
                Use dark theme for better visibility
              </div>
            </div>
            <div
              className={`toggle-switch ${darkMode ? "active" : ""}`}
              onClick={() => setDarkMode(!darkMode)}
            >
              <div className="toggle-slider"></div>
            </div>
          </div>
        </div>

        <div className="settings-section">
          <h3 className="settings-title">Account</h3>

          <div className="settings-item" style={{ cursor: "pointer" }}>
            <div className="settings-item-content">
              <div className="settings-item-title">Change Password</div>
              <div className="settings-item-description">
                Update your account password
              </div>
            </div>
            <ChevronRight className="w-5 h-5" style={{ color: "#94a3b8" }} />
          </div>

          <div className="settings-item" style={{ cursor: "pointer" }}>
            <div className="settings-item-content">
              <div className="settings-item-title">Privacy Settings</div>
              <div className="settings-item-description">
                Manage your data and privacy
              </div>
            </div>
            <ChevronRight className="w-5 h-5" style={{ color: "#94a3b8" }} />
          </div>
        </div>

        {/* Save button */}
        <div style={{ marginTop: "1.5rem", display: "flex", gap: "0.75rem", alignItems: "center" }}>
          <button
            className="btn-primary"
            onClick={handleSaveStudentSettings}
            disabled={settingsSaving}
            style={{ opacity: settingsSaving ? 0.7 : 1 }}
          >
            {settingsSaving ? "Saving…" : settingsSaved ? "✓ Saved!" : "Save Preferences"}
          </button>
          {settingsSaved && (
            <span style={{ color: "#10b981", fontSize: "0.85rem" }}>Preferences saved successfully.</span>
          )}
        </div>
      </div>
    </div>
  );

  const renderHelp = () => (
    <div className="dashboard-content">
      <div className="card">
        <h2 className="page-heading">Help & Support</h2>
        <p className="page-description">
          Get assistance with your questions and concerns
        </p>

        <div className="help-section">
          <div className="help-grid">
            {helpCards.map((card, idx) => (
              <div key={idx} className="help-card-item">
                <div className="help-icon">{card.icon}</div>
                <div className="help-card-title">{card.title}</div>
                <div className="help-card-description">{card.description}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="help-section">
          <h3 className="settings-title">Frequently Asked Questions</h3>
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="faq-item"
              onClick={() => setSelectedFaq(selectedFaq === idx ? null : idx)}
            >
              <div className="faq-question">
                {faq.question}
                <ChevronRight
                  className="w-5 h-5"
                  style={{
                    color: "#94a3b8",
                    transform:
                      selectedFaq === idx ? "rotate(90deg)" : "rotate(0)",
                    transition: "transform 0.2s ease",
                  }}
                />
              </div>
              {selectedFaq === idx && (
                <div className="faq-answer">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>

        <div className="help-section">
          <div
            style={{
              background: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
              borderRadius: "16px",
              padding: "2rem",
              textAlign: "center",
              color: "white",
            }}
          >
            <h3
              style={{
                fontSize: "1.5rem",
                fontWeight: "700",
                marginBottom: "0.5rem",
              }}
            >
              Still need help?
            </h3>
            <div
              style={{
                display: "flex",
                gap: "1rem",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <button className="btn-primary">Contact Support</button>
              <button className="btn-secondary">Live Chat</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // ── QR Scanner Functions ──────────────────────────────────────────────────
  const stopScanner = useCallback(() => {
    if (scanIntervalRef.current) {
      clearInterval(scanIntervalRef.current);
      scanIntervalRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setScanning(false);
  }, []);

  const startScanner = useCallback(async () => {
    setScanResult(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setScanning(true);

      // Use BarcodeDetector if available, otherwise show fallback
      if ("BarcodeDetector" in window) {
        const BarcodeDetectorAPI = (window as unknown as { BarcodeDetector: BarcodeDetectorConstructor }).BarcodeDetector;
        const detector = new BarcodeDetectorAPI({ formats: ["qr_code"] });
        scanIntervalRef.current = setInterval(async () => {
          if (!videoRef.current || scanProcessing) return;
          try {
            const barcodes = await detector.detect(videoRef.current);
            if (barcodes.length > 0) {
              const qrData = barcodes[0].rawValue;
              if (qrData) {
                stopScanner();
                await handleScanResult(qrData);
              }
            }
          } catch {
            // Detection error, silently retry
          }
        }, 500);
      }
    } catch {
      setScanResult({
        success: false,
        message: "Camera access denied. Please allow camera permissions.",
      });
    }
  }, [scanProcessing, stopScanner]);

  const handleScanResult = async (qrData: string) => {
    setScanProcessing(true);
    try {
      const res = await fetch("/api/attendance/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ qrData }),
      });
      const json = await res.json();
      setScanResult({
        success: json.success,
        message: json.message || (json.success ? "Attendance recorded!" : "Scan failed."),
      });
    } catch {
      setScanResult({ success: false, message: "Network error. Please try again." });
    } finally {
      setScanProcessing(false);
    }
  };

  // Clean up scanner when leaving tab
  useEffect(() => {
    if (activeTab !== "scan-qr") {
      stopScanner();
    }
  }, [activeTab, stopScanner]);



  // ── Render: Scan QR ─────────────────────────────────────────────────────
  const renderScanQR = () => (
    <div className="dashboard-content">
      <div className="card" style={{ textAlign: "center" }}>
        <h2 className="page-heading">Scan QR Code</h2>
        <p className="page-description">
          Point your camera at the bus QR code to record your attendance
        </p>

        {/* Scanner Area */}
        <div
          style={{
            maxWidth: "400px",
            margin: "2rem auto",
            position: "relative",
            borderRadius: "16px",
            overflow: "hidden",
            background: "#0f172a",
            aspectRatio: "1",
          }}
        >
          <video
            ref={videoRef}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: scanning ? "block" : "none",
            }}
            playsInline
            muted
          />
          {!scanning && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: "100%",
                gap: "1rem",
                padding: "2rem",
              }}
            >
              <ScanLine
                style={{ width: "64px", height: "64px", color: "#6366f1" }}
              />
              <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>
                Camera preview will appear here
              </p>
            </div>
          )}
          {/* Scan Frame Overlay */}
          {scanning && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                pointerEvents: "none",
              }}
            >
              <div
                style={{
                  width: "70%",
                  height: "70%",
                  border: "3px solid #6366f1",
                  borderRadius: "16px",
                  boxShadow: "0 0 0 9999px rgba(0,0,0,0.4)",
                }}
              />
            </div>
          )}
        </div>

        {/* Controls */}
        <div style={{ marginTop: "1.5rem", display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          {!scanning ? (
            <button className="btn-primary" onClick={startScanner}>
              <Camera style={{ width: "18px", height: "18px", display: "inline", marginRight: "0.5rem" }} />
              Start Scanner
            </button>
          ) : (
            <button className="btn-outline" onClick={stopScanner} style={{ borderColor: "#ef4444", color: "#ef4444" }}>
              <XCircle style={{ width: "18px", height: "18px", display: "inline", marginRight: "0.5rem" }} />
              Stop Scanner
            </button>
          )}
        </div>

        {/* Processing */}
        {scanProcessing && (
          <div style={{ marginTop: "1.5rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", color: "#6366f1" }}>
            <Loader2 style={{ width: "20px", height: "20px", animation: "spin 1s linear infinite" }} />
            Recording attendance…
          </div>
        )}

        {/* Result */}
        {scanResult && (
          <div
            style={{
              marginTop: "1.5rem",
              padding: "1rem 1.5rem",
              borderRadius: "12px",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.75rem",
              background: scanResult.success
                ? "rgba(16,185,129,0.15)"
                : "rgba(239,68,68,0.15)",
              border: `1px solid ${scanResult.success ? "#10b981" : "#ef4444"}`,
              color: scanResult.success ? "#10b981" : "#ef4444",
              fontSize: "0.95rem",
            }}
          >
            {scanResult.success ? (
              <CheckCircle2 style={{ width: "20px", height: "20px", flexShrink: 0 }} />
            ) : (
              <XCircle style={{ width: "20px", height: "20px", flexShrink: 0 }} />
            )}
            {scanResult.message}
          </div>
        )}

        {/* BarcodeDetector not supported fallback */}
        {typeof window !== "undefined" && !("BarcodeDetector" in window) && scanning && (
          <div
            style={{
              marginTop: "1.5rem",
              padding: "1rem",
              borderRadius: "12px",
              background: "rgba(245,158,11,0.15)",
              border: "1px solid #f59e0b",
              color: "#f59e0b",
              fontSize: "0.85rem",
            }}
          >
            Your browser does not support automatic QR detection. Please use Chrome, Edge, or Safari for the best experience.
          </div>
        )}
      </div>
    </div>
  );



  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return renderDashboard();
      case "profile":
        return renderProfile();
      case "schedule":
        return renderSchedule();
      case "pass":
        return renderPass();
      case "routes":
        return renderRoutes();
      case "scan-qr":
        return renderScanQR();
      case "settings":
        return renderSettings();
      case "help":
        return renderHelp();
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="dashboard-layout">
      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div 
          className="mobile-overlay"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      
      <aside className={`sidebar ${mobileMenuOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-header">
          <div className="logo-icon">
            <Bus className="w-6 h-6" />
          </div>
          <div>
            <div className="logo-title">CampusRide</div>
            <div className="logo-subtitle">Student Portal</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleMobileNavClick(item.id)}
              className={`nav-item ${activeTab === item.id ? "nav-item-active" : ""}`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-divider"></div>
        <button className="logout-btn" onClick={handleLogout}>
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </aside>

      <main className="main-content">
        <header className="header">
          {/* Mobile Menu Toggle */}
          <button 
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <div className="search-container">
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="Search routes, stops, or buses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="header-actions">
            <div className="user-avatar">
              <User className="w-5 h-5" />
            </div>
          </div>
        </header>

        {renderContent()}
      </main>
    </div>
  );
}
