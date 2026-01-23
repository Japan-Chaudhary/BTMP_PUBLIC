'use client';

import { useState } from 'react';
import { 
  Users, 
  Bus, 
  Calendar, 
  MapPin, 
  DollarSign, 
  Activity,
  FileText,
  CreditCard,
  UserCheck,
  Settings,
  Wrench,
  BookOpen,
  TrendingUp,
  Search,
  Bell,
  User,
  LogOut,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
  Clock
} from 'lucide-react';
import './admin.css';

type MenuName = 'Dashboard' | 'Buses' | 'Routes' | 'Schedules' | 'Drivers' | 'Bookings' | 'Passengers' | 'Payments' | 'Maintenance' | 'Reports' | 'Settings';

interface MenuItem {
  name: MenuName;
  icon: React.ElementType;
}

interface Stat {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ElementType;
  color: string;
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

interface RecentActivity {
  id: string;
  type: 'booking' | 'maintenance' | 'driver' | 'payment';
  title: string;
  description: string;
  time: string;
  status: 'success' | 'warning' | 'pending';
}

interface AlertItem {
  id: string;
  severity: 'high' | 'medium' | 'low';
  title: string;
  message: string;
  time: string;
}

export default function AdminPanel() {
  const [activeMenu, setActiveMenu] = useState<MenuName>('Dashboard');
  const [searchQuery, setSearchQuery] = useState('');

  const menuItems: MenuItem[] = [
    { name: 'Dashboard', icon: Activity },
    { name: 'Buses', icon: Bus },
    { name: 'Routes', icon: MapPin },
    { name: 'Schedules', icon: Calendar },
    { name: 'Drivers', icon: Users },
    { name: 'Bookings', icon: FileText },
    { name: 'Passengers', icon: UserCheck },
    { name: 'Payments', icon: CreditCard },
    { name: 'Maintenance', icon: Wrench },
    { name: 'Reports', icon: BookOpen },
    { name: 'Settings', icon: Settings },
  ];

  const stats: Stat[] = [
    {
      title: 'TOTAL BUSES',
      value: '45',
      subtitle: '40 active • 5 maintenance',
      icon: Bus,
      color: '#6366f1',
      trend: { value: '+8%', isPositive: true }
    },
    {
      title: 'TOTAL ROUTES',
      value: '28',
      subtitle: '22 active • 6 inactive',
      icon: MapPin,
      color: '#a855f7',
      trend: { value: '+3%', isPositive: true }
    },
    {
      title: 'TODAY\'S TRIPS',
      value: '156',
      subtitle: '132 completed • 24 ongoing',
      icon: Calendar,
      color: '#10b981',
      trend: { value: '+12%', isPositive: true }
    },
    {
      title: 'ACTIVE DRIVERS',
      value: '68',
      subtitle: '62 on duty • 6 off duty',
      icon: Users,
      color: '#3b82f6',
      trend: { value: '-2%', isPositive: false }
    },
    {
      title: 'TODAY\'S BOOKINGS',
      value: '342',
      subtitle: '298 confirmed • 44 pending',
      icon: FileText,
      color: '#f59e0b',
      trend: { value: '+15%', isPositive: true }
    },
    {
      title: 'OCCUPANCY RATE',
      value: '78%',
      subtitle: 'Average across all buses',
      icon: TrendingUp,
      color: '#ec4899',
      trend: { value: '+5%', isPositive: true }
    },
    {
      title: 'REVENUE TODAY',
      value: '$8,450',
      subtitle: '$245,890 this month',
      icon: DollarSign,
      color: '#14b8a6',
      trend: { value: '+22%', isPositive: true }
    }
  ];

  const recentActivities: RecentActivity[] = [
    {
      id: '1',
      type: 'booking',
      title: 'New Booking Created',
      description: 'Route 101 - North Campus (3 passengers)',
      time: '5 min ago',
      status: 'success'
    },
    {
      id: '2',
      type: 'maintenance',
      title: 'Maintenance Scheduled',
      description: 'Bus #BUS-042 - Routine checkup',
      time: '12 min ago',
      status: 'warning'
    },
    {
      id: '3',
      type: 'driver',
      title: 'Driver Check-In',
      description: 'John Smith started shift for Route 204',
      time: '25 min ago',
      status: 'success'
    },
    {
      id: '4',
      type: 'payment',
      title: 'Payment Received',
      description: '$125.00 from monthly pass purchase',
      time: '45 min ago',
      status: 'success'
    }
  ];

  const alerts: AlertItem[] = [
    {
      id: '1',
      severity: 'high',
      title: 'Bus Maintenance Due',
      message: 'Bus #BUS-023 requires immediate attention',
      time: '2h ago'
    },
    {
      id: '2',
      severity: 'medium',
      title: 'Driver Shortage Alert',
      message: '3 routes need driver assignment for tomorrow',
      time: '4h ago'
    },
    {
      id: '3',
      severity: 'low',
      title: 'Route Optimization',
      message: 'Route 305 efficiency can be improved by 12%',
      time: '1d ago'
    }
  ];

  const renderDashboard = () => (
    <div className="admin-content">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard Overview</h1>
          <p className="page-subtitle">Real-time insights into your bus transportation system</p>
        </div>
        <div className="header-actions">
          <button className="btn-outline">
            <FileText className="w-4 h-4" />
            Export Report
          </button>
          <button className="btn-primary">
            <Activity className="w-4 h-4" />
            Live Tracking
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div 
              key={index} 
              className="stat-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="stat-header">
                <div className="stat-info">
                  <h3 className="stat-title">{stat.title}</h3>
                  <p className="stat-value">{stat.value}</p>
                  <p className="stat-subtitle">{stat.subtitle}</p>
                  {stat.trend && (
                    <div className={`stat-trend ${stat.trend.isPositive ? 'trend-positive' : 'trend-negative'}`}>
                      <TrendingUp className="w-3 h-3" />
                      {stat.trend.value} from last month
                    </div>
                  )}
                </div>
                <div 
                  className="stat-icon"
                  style={{ backgroundColor: `${stat.color}20` }}
                >
                  <Icon size={28} style={{ color: stat.color }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Grid */}
      <div className="bottom-grid">
        {/* Recent Activity */}
        <div className="card activity-card">
          <div className="card-header">
            <h2 className="card-title">Recent Activity</h2>
            <button className="text-link">View All</button>
          </div>
          <div className="activity-list">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="activity-item">
                <div 
                  className={`activity-icon activity-icon-${activity.status}`}
                >
                  {activity.status === 'success' && <CheckCircle2 className="w-5 h-5" />}
                  {activity.status === 'warning' && <AlertCircle className="w-5 h-5" />}
                  {activity.status === 'pending' && <Clock className="w-5 h-5" />}
                </div>
                <div className="activity-content">
                  <div className="activity-title">{activity.title}</div>
                  <div className="activity-description">{activity.description}</div>
                </div>
                <div className="activity-time">{activity.time}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts */}
        <div className="card alerts-card">
          <div className="card-header">
            <h2 className="card-title">System Alerts</h2>
            <button className="text-link">Manage</button>
          </div>
          <div className="alerts-list">
            {alerts.map((alert) => (
              <div key={alert.id} className="alert-item">
                <div className={`alert-indicator alert-${alert.severity}`}></div>
                <div className="alert-content">
                  <div className="alert-header">
                    <span className="alert-title">{alert.title}</span>
                    <span className={`alert-badge alert-badge-${alert.severity}`}>
                      {alert.severity}
                    </span>
                  </div>
                  <p className="alert-message">{alert.message}</p>
                  <span className="alert-time">{alert.time}</span>
                </div>
                <button className="alert-action">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h2 className="section-title">Quick Actions</h2>
        <div className="actions-grid">
          <button className="action-card">
            <Bus className="w-6 h-6" />
            <span>Add New Bus</span>
          </button>
          <button className="action-card">
            <MapPin className="w-6 h-6" />
            <span>Create Route</span>
          </button>
          <button className="action-card">
            <Users className="w-6 h-6" />
            <span>Register Driver</span>
          </button>
          <button className="action-card">
            <Calendar className="w-6 h-6" />
            <span>Schedule Trip</span>
          </button>
        </div>
      </div>
    </div>
  );

  const renderOtherPages = (title: string) => (
    <div className="admin-content">
      <div className="page-header">
        <div>
          <h1 className="page-title">{title}</h1>
          <p className="page-subtitle">Manage and monitor your {title.toLowerCase()}</p>
        </div>
      </div>
      <div className="card">
        <div className="empty-state">
          <div className="empty-icon">
            <Activity className="w-12 h-12" />
          </div>
          <h3 className="empty-title">{title} Content</h3>
          <p className="empty-description">
            This section is under development. Content for {title} will be available soon.
          </p>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch(activeMenu) {
      case 'Dashboard': return renderDashboard();
      case 'Buses': return renderOtherPages('Buses');
      case 'Routes': return renderOtherPages('Routes');
      case 'Schedules': return renderOtherPages('Schedules');
      case 'Drivers': return renderOtherPages('Drivers');
      case 'Bookings': return renderOtherPages('Bookings');
      case 'Passengers': return renderOtherPages('Passengers');
      case 'Payments': return renderOtherPages('Payments');
      case 'Maintenance': return renderOtherPages('Maintenance');
      case 'Reports': return renderOtherPages('Reports');
      case 'Settings': return renderOtherPages('Settings');
      default: return renderDashboard();
    }
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <div className="logo-icon">
            <Bus className="w-6 h-6" />
          </div>
          <div>
            <div className="logo-title">Capstone Project</div>
            <div className="logo-subtitle">Admin Panel</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeMenu === item.name;
            return (
              <button
                key={item.name}
                onClick={() => setActiveMenu(item.name)}
                className={`nav-item ${isActive ? 'nav-item-active' : ''}`}
              >
                <Icon className="w-5 h-5" />
                <span className="nav-text">{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-divider"></div>
        <button className="logout-btn">
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        {/* Header */}
        <header className="admin-header">
          <div className="search-container">
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="Search buses, routes, drivers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="header-actions-right">
            <button className="notification-btn">
              <Bell className="w-5 h-5" />
              <span className="notification-badge">5</span>
            </button>
            <div className="user-menu">
              <div className="user-avatar">
                <User className="w-5 h-5" />
              </div>
              <div className="user-info">
                <div className="user-name">Admin User</div>
                <div className="user-role">System Administrator</div>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        {renderContent()}
      </main>
    </div>
  );
}