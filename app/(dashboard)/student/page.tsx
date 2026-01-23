'use client';

import { useState } from 'react';
import { 
  LayoutDashboard, 
  User, 
  Calendar, 
  Ticket, 
  MapPin, 
  Settings, 
  HelpCircle, 
  Search, 
  Bell, 
  LogOut,
  Bus,
  TrendingUp,
  CheckCircle,
  Clock,
  AlertCircle,
  Info,
  Star
} from 'lucide-react';
import './dashboard.css';

type TabId = 'dashboard' | 'profile' | 'schedule' | 'pass' | 'routes' | 'settings' | 'help';

interface MenuItem {
  id: TabId;
  label: string;
  icon: React.ReactNode;
}

interface Stat {
  label: string;
  value: string;
  icon: React.ReactNode;
  color: string;
  highlight?: boolean;
}

interface LiveBus {
  number: string;
  route: string;
  nextStop: string;
  status: string;
  time: string;
  statusColor: string;
}

interface Notification {
  title: string;
  message: string;
  time: string;
  type: 'warning' | 'info' | 'success';
  icon: React.ReactNode;
}

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');

  const menuItems: MenuItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'profile', label: 'Your Profile', icon: <User className="w-5 h-5" /> },
    { id: 'schedule', label: 'Bus Schedule', icon: <Calendar className="w-5 h-5" /> },
    { id: 'pass', label: 'Bus Pass', icon: <Ticket className="w-5 h-5" /> },
    { id: 'routes', label: 'Routes', icon: <MapPin className="w-5 h-5" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
    { id: 'help', label: 'Help & Support', icon: <HelpCircle className="w-5 h-5" /> }
  ];

  const stats: Stat[] = [
    { label: 'Active Routes', value: '12', icon: <MapPin className="w-6 h-6" />, color: '#3b82f6' },
    { label: 'Buses Running', value: '48', icon: <Bus className="w-6 h-6" />, color: '#a855f7' },
    { label: 'Pass Status', value: 'Active', icon: <CheckCircle className="w-6 h-6" />, highlight: true, color: '#10b981' },
    { label: 'Total Trips', value: '124', icon: <TrendingUp className="w-6 h-6" />, color: '#f59e0b' }
  ];

  const liveBuses: LiveBus[] = [
    { number: '101', route: 'Route 101 - North Campus', nextStop: 'Main Gate', status: 'On Time', time: '5 min away', statusColor: '#10b981' },
    { number: '204', route: 'Route 204 - City Center', nextStop: 'Library', status: 'Delayed', time: '12 min away', statusColor: '#ef4444' },
    { number: '305', route: 'Route 305 - South Campus', nextStop: 'Engineering Block', status: 'On Time', time: '8 min away', statusColor: '#10b981' },
    { number: '102', route: 'Route 102 - West Campus', nextStop: 'Sports Complex', status: 'On Time', time: '3 min away', statusColor: '#10b981' }
  ];

  const notifications: Notification[] = [
    { title: 'Schedule Change', message: 'Route 204 will be delayed by 10 mins tomorrow.', time: '2h ago', type: 'warning', icon: <AlertCircle className="w-5 h-5" /> },
    { title: 'Pass Expiring', message: 'Your semester pass expires in 12 days.', time: '3h ago', type: 'info', icon: <Info className="w-5 h-5" /> },
    { title: 'New Route Added', message: 'Route 401 now serves Medical District.', time: '1d ago', type: 'success', icon: <CheckCircle className="w-5 h-5" /> }
  ];

  const renderDashboard = () => (
    <div className="dashboard-content">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            Current Semester: Spring 2026
          </div>
          <h1 className="hero-title">
            Ready for your next trip, Japan?
          </h1>
          <p className="hero-subtitle">
            Your pass expires in 12 days. 
          </p>
          <div className="hero-actions">
            <button className="btn-primary">
              View Schedule
            </button>
            <button className="btn-secondary">
              Track Bus
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="bus-illustration">
            <Bus className="bus-icon" />
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((stat, idx) => (
          <div 
            key={idx} 
            className={`stat-card ${stat.highlight ? 'stat-card-highlight' : ''}`}
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            <div 
              className="stat-icon"
              style={{ backgroundColor: `${stat.color}20` }}
            >
              <div style={{ color: stat.color }}>
                {stat.icon}
              </div>
            </div>
            <div className="stat-content">
              <div className="stat-label">{stat.label}</div>
              <div className="stat-value">{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="main-grid">
        {/* Live Bus Status */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Your Bus Status</h2>
            <button className="text-link">View All</button>
          </div>
          <div className="bus-list">
            {liveBuses.map((bus, idx) => (
              <div key={idx} className="bus-item">
                <div 
                  className="bus-number"
                  style={{ backgroundColor: bus.statusColor }}
                >
                  {bus.number}
                </div>
                <div className="bus-info">
                  <div className="bus-route">{bus.route}</div>
                  <div className="bus-next-stop">
                    <MapPin className="w-4 h-4" />
                    Next Stop: {bus.nextStop}
                  </div>
                </div>
                <div className="bus-status-container">
                  <div 
                    className="bus-status-badge"
                    style={{ 
                      color: bus.statusColor,
                      backgroundColor: `${bus.statusColor}15`
                    }}
                  >
                    {bus.status}
                  </div>
                  <div className="bus-time">{bus.time}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Help Card */}
          <div className="help-card">
            <div>
              <h3 className="help-title">Need Help?</h3>
              <p className="help-subtitle">Contact support for route issues</p>
            </div>
            <button className="btn-light">Support</button>
          </div>
        </div>

        {/* Notifications */}
        <div className="card">
          <div className="card-header-simple">
            <h2 className="card-title">Notifications</h2>
          </div>
          <div className="notification-list">
            {notifications.map((notif, idx) => (
              <div key={idx} className="notification-item">
                <div className="notification-icon">
                  {notif.icon}
                </div>
                <div className="notification-content">
                  <div className="notification-title">{notif.title}</div>
                  <div className="notification-message">{notif.message}</div>
                  <div className="notification-time">{notif.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="dashboard-content">
      <div className="card profile-card">
        <h2 className="profile-heading">Your Profile</h2>
        <div className="profile-grid">
          <div className="profile-avatar-section">
            <div className="profile-avatar">
              <User className="w-16 h-16" />
            </div>
            <button className="btn-outline">Change Photo</button>
          </div>
          <div className="profile-form">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input 
                  type="text" 
                  defaultValue="Japan Chaudhary" 
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Student ID</label>
                <input 
                  type="text" 
                  defaultValue="23012011009" 
                  className="form-input"
                />
              </div>
            </div>
            <button className="btn-primary btn-full">Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderOtherPages = (title: string) => (
    <div className="dashboard-content">
      <div className="card">
        <h2 className="page-heading">{title}</h2>
        <p className="page-description">Content for {title} page goes here...</p>
      </div>
    </div>
  );

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard': return renderDashboard();
      case 'profile': return renderProfile();
      case 'schedule': return renderOtherPages('Bus Schedule');
      case 'pass': return renderOtherPages('Bus Pass');
      case 'routes': return renderOtherPages('Routes');
      case 'settings': return renderOtherPages('Settings');
      case 'help': return renderOtherPages('Help & Support');
      default: return renderDashboard();
    }
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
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
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`nav-item ${activeTab === item.id ? 'nav-item-active' : ''}`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-divider"></div>
        <button className="logout-btn">
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <header className="header">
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
            <button className="notification-btn">
              <Bell className="w-5 h-5" />
              <span className="notification-badge"></span>
            </button>
            <div className="user-avatar">
              <User className="w-5 h-5" />
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        {renderContent()}
      </main>
    </div>
  );
}