'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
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
  CreditCard,
  Download,
  Eye,
  ChevronRight,
  Phone,
  Mail,
  Home,
  Navigation,
  Route as RouteIcon,
  Check,
  X,
  Plus,
  FileText,
  DollarSign,
  Calendar as CalendarIcon,
  Filter
} from 'lucide-react';
import './dashboard.css';

interface Bus {
  id: string;
  bus_number: string;
  route_name: string;
  next_stop: string;
  status: string;
  estimated_time: string;
  route_id: string;
}

interface Route {
  id: string;
  route_number: string;
  route_name: string;
  description: string;
  color: string;
}

interface Stop {
  id: string;
  stop_name: string;
  arrival_time: string;
  route_id: string;
}

interface Schedule {
  id: string;
  departure_time: string;
  route_name: string;
  stops_description: string;
  status: string;
  route_id: string;
}

interface Student {
  id: string;
  full_name: string;
  student_id: string;
  email: string;
  phone: string;
  department: string;
  year: string;
  address: string;
}

interface BusPass {
  id: string;
  pass_number: string;
  valid_from: string;
  valid_until: string;
  status: string;
  pass_type: string;
  route_access: string;
}

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [selectedFaq, setSelectedFaq] = useState<number | null>(null);
  
  const [buses, setBuses] = useState<Bus[]>([]);
  const [routes, setRoutes] = useState<Route[]>([]);
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [student, setStudent] = useState<Student | null>(null);
  const [busPass, setBusPass] = useState<BusPass | null>(null);
  const [loading, setLoading] = useState(true);

  const supabase = createClient();

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        fetchBuses(),
        fetchRoutes(),
        fetchSchedules(),
        fetchStudentData(),
        fetchBusPass()
      ]);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchBuses = async () => {
    try {
      const { data, error } = await supabase
        .from('buses')
        .select('*')
        .eq('status', 'active')
        .limit(4);

      if (error) throw error;
      setBuses(data || []);
    } catch (error) {
      console.error('Error fetching buses:', error);
    }
  };

  const fetchRoutes = async () => {
    try {
      const { data, error } = await supabase
        .from('routes')
        .select('*')
        .order('route_number', { ascending: true });

      if (error) throw error;
      setRoutes(data || []);
    } catch (error) {
      console.error('Error fetching routes:', error);
    }
  };

  const fetchSchedules = async () => {
    try {
      const { data, error } = await supabase
        .from('schedules')
        .select('*')
        .order('departure_time', { ascending: true })
        .limit(5);

      if (error) throw error;
      setSchedules(data || []);
    } catch (error) {
      console.error('Error fetching schedules:', error);
    }
  };

  const fetchStudentData = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        const { data, error } = await supabase
          .from('students')
          .select('*')
          .eq('user_id', user.id)
          .single();

        if (error) throw error;
        setStudent(data);
      }
    } catch (error) {
      console.error('Error fetching student data:', error);
    }
  };

  const fetchBusPass = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        const { data, error } = await supabase
          .from('bus_passes')
          .select('*')
          .eq('student_id', user.id)
          .eq('status', 'active')
          .single();

        if (error) throw error;
        setBusPass(data);
      }
    } catch (error) {
      console.error('Error fetching bus pass:', error);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = '/login';
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'profile', label: 'Your Profile', icon: <User className="w-5 h-5" /> },
    { id: 'schedule', label: 'Bus Schedule', icon: <Calendar className="w-5 h-5" /> },
    { id: 'pass', label: 'Bus Pass', icon: <Ticket className="w-5 h-5" /> },
    { id: 'routes', label: 'Routes', icon: <MapPin className="w-5 h-5" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
    { id: 'help', label: 'Help & Support', icon: <HelpCircle className="w-5 h-5" /> }
  ];

  const stats = [
    { label: 'Active Routes', value: routes.length.toString(), icon: <MapPin className="w-6 h-6" />, color: '#3b82f6' },
    { label: 'Buses Running', value: buses.length.toString(), icon: <Bus className="w-6 h-6" />, color: '#a855f7' },
    { label: 'Pass Status', value: busPass?.status || 'Inactive', icon: <CheckCircle className="w-6 h-6" />, highlight: busPass?.status === 'active', color: '#10b981' },
    { label: 'Total Trips', value: '124', icon: <TrendingUp className="w-6 h-6" />, color: '#f59e0b' }
  ];

  const notificationItems = [
    { title: 'Schedule Change', message: 'Route 204 will be delayed by 10 mins tomorrow.', time: '2h ago', type: 'warning', icon: <AlertCircle className="w-5 h-5" /> },
    { title: 'Pass Expiring', message: 'Your semester pass expires in 12 days.', time: '3h ago', type: 'info', icon: <Info className="w-5 h-5" /> },
    { title: 'New Route Added', message: 'Route 401 now serves Medical District.', time: '1d ago', type: 'success', icon: <CheckCircle className="w-5 h-5" /> }
  ];

  const helpCards = [
    { icon: <Phone className="w-6 h-6" />, title: 'Call Support', description: 'Speak with our support team' },
    { icon: <Mail className="w-6 h-6" />, title: 'Email Us', description: 'Send us your questions' },
    { icon: <FileText className="w-6 h-6" />, title: 'Documentation', description: 'Browse our guides' },
    { icon: <Info className="w-6 h-6" />, title: 'FAQ', description: 'Find quick answers' }
  ];

  const faqs = [
    { 
      question: 'How do I renew my bus pass?', 
      answer: 'You can renew your bus pass online through the student portal or visit the transport office in the Admin Building. Renewal should be done at least 7 days before expiration.' 
    },
    { 
      question: 'What if my bus is delayed?', 
      answer: 'Check the real-time bus tracking on your dashboard. If delays exceed 15 minutes, alternative arrangements will be communicated via SMS and email.' 
    },
    { 
      question: 'Can I change my route preference?', 
      answer: 'Yes, route preferences can be changed once per semester. Submit a request through Settings → Route Preferences. Changes take effect within 3 business days.' 
    },
    { 
      question: 'How do I report a lost pass?', 
      answer: 'Report lost passes immediately through the app or contact support. A replacement pass costs $15 and will be issued within 24 hours.' 
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'on time':
      case 'active':
        return '#10b981';
      case 'delayed':
        return '#ef4444';
      case 'cancelled':
        return '#94a3b8';
      default:
        return '#6366f1';
    }
  };

  const formatTime = (time: string) => {
    const date = new Date(time);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const renderDashboard = () => (
    <div className="dashboard-content">
      <div className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            Current Semester: Spring 2026
          </div>
          <h1 className="hero-title">
            Ready for your next trip, {student?.full_name?.split(' ')[0] || 'Student'}?
          </h1>
          <p className="hero-subtitle">
            Your pass {busPass ? `expires on ${formatDate(busPass.valid_until)}` : 'is not active'}
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => setActiveTab('schedule')}>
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

      <div className="main-grid">
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Live Bus Status</h2>
            <button className="text-link" onClick={() => setActiveTab('schedule')}>View All</button>
          </div>
          <div className="bus-list">
            {loading ? (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#94a3b8' }}>
                Loading buses...
              </div>
            ) : buses.length > 0 ? (
              buses.map((bus, idx) => (
                <div key={bus.id} className="bus-item">
                  <div 
                    className="bus-number"
                    style={{ backgroundColor: getStatusColor(bus.status) }}
                  >
                    {bus.bus_number}
                  </div>
                  <div className="bus-info">
                    <div className="bus-route">{bus.route_name}</div>
                    <div className="bus-next-stop">
                      <MapPin className="w-4 h-4" />
                      Next Stop: {bus.next_stop}
                    </div>
                  </div>
                  <div className="bus-status-container">
                    <div 
                      className="bus-status-badge"
                      style={{ 
                        color: getStatusColor(bus.status),
                        backgroundColor: `${getStatusColor(bus.status)}15`
                      }}
                    >
                      {bus.status}
                    </div>
                    <div className="bus-time">{bus.estimated_time}</div>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#94a3b8' }}>
                No active buses at the moment
              </div>
            )}
          </div>

          <div className="help-card" onClick={() => setActiveTab('help')}>
            <div>
              <h3 className="help-title">Need Help?</h3>
              <p className="help-subtitle">Contact support for route issues</p>
            </div>
            <button className="btn-light">Support</button>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Notifications</h2>
          </div>
          <div className="notification-list">
            {notificationItems.map((notif, idx) => (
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
              <User style={{ width: '64px', height: '64px' }} />
            </div>
            <button className="btn-outline">Change Photo</button>
          </div>
          <div className="profile-form">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input 
                  type="text" 
                  defaultValue={student?.full_name || ''} 
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Student ID</label>
                <input 
                  type="text" 
                  defaultValue={student?.student_id || ''} 
                  className="form-input"
                  disabled
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input 
                  type="email" 
                  defaultValue={student?.email || ''} 
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input 
                  type="tel" 
                  defaultValue={student?.phone || ''} 
                  className="form-input"
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Department</label>
                <input 
                  type="text" 
                  defaultValue={student?.department || ''} 
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Year</label>
                <input 
                  type="text" 
                  defaultValue={student?.year || ''} 
                  className="form-input"
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Home Address</label>
              <input 
                type="text" 
                defaultValue={student?.address || ''} 
                className="form-input"
              />
            </div>
            <button className="btn-primary btn-full">Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSchedule = () => (
    <div className="dashboard-content">
      <div className="card">
        <h2 className="page-heading">Bus Schedule</h2>
        <p className="page-description">View all bus timings and routes for your daily commute</p>
        
        <div className="schedule-grid">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '2rem', color: '#94a3b8' }}>
              Loading schedules...
            </div>
          ) : schedules.length > 0 ? (
            schedules.map((schedule, idx) => {
              const time = new Date(schedule.departure_time);
              const hour = time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }).split(':')[0];
              const minute = time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }).split(':')[1];
              const period = parseInt(hour) >= 12 ? 'PM' : 'AM';
              const displayHour = parseInt(hour) > 12 ? parseInt(hour) - 12 : hour;

              return (
                <div key={schedule.id} className="schedule-item">
                  <div className="schedule-time">
                    <div className="schedule-hour">{displayHour}:{minute}</div>
                    <div className="schedule-period">{period}</div>
                  </div>
                  <div className="schedule-details">
                    <div className="schedule-route-name">{schedule.route_name}</div>
                    <div className="schedule-stops">
                      <RouteIcon className="w-4 h-4" />
                      {schedule.stops_description}
                    </div>
                  </div>
                  <div 
                    className="schedule-badge"
                    style={{
                      color: getStatusColor(schedule.status),
                      backgroundColor: `${getStatusColor(schedule.status)}15`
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
            <div style={{ textAlign: 'center', padding: '2rem', color: '#94a3b8' }}>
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
              <div className="pass-type">{busPass?.pass_type?.toUpperCase() || 'BUS PASS'}</div>
              <div style={{ fontSize: '0.75rem', opacity: 0.8, marginTop: '0.25rem' }}>Spring 2026</div>
            </div>
            <div className="pass-status">
              <CheckCircle className="w-4 h-4" style={{ display: 'inline', marginRight: '0.5rem' }} />
              {busPass?.status || 'Inactive'}
            </div>
          </div>
          
          <div className="pass-student-info">
            <div className="pass-student-name">{student?.full_name || 'Student Name'}</div>
            <div className="pass-student-id">ID: {student?.student_id || 'N/A'}</div>
          </div>

          <div className="pass-details">
            <div className="pass-detail">
              <div className="pass-detail-label">Valid From</div>
              <div className="pass-detail-value">{busPass ? formatDate(busPass.valid_from) : 'N/A'}</div>
            </div>
            <div className="pass-detail">
              <div className="pass-detail-label">Valid Until</div>
              <div className="pass-detail-value">{busPass ? formatDate(busPass.valid_until) : 'N/A'}</div>
            </div>
            <div className="pass-detail">
              <div className="pass-detail-label">Route Access</div>
              <div className="pass-detail-value">{busPass?.route_access || 'N/A'}</div>
            </div>
            <div className="pass-detail">
              <div className="pass-detail-label">Pass Number</div>
              <div className="pass-detail-value">{busPass?.pass_number || 'N/A'}</div>
            </div>
          </div>
        </div>

        <div className="pass-actions">
          <button className="btn-primary">
            <Download className="w-5 h-5" style={{ display: 'inline', marginRight: '0.5rem' }} />
            Download Pass
          </button>
          <button className="btn-outline">
            <CreditCard className="w-5 h-5" style={{ display: 'inline', marginRight: '0.5rem' }} />
            Renew Pass
          </button>
        </div>

        <div className="card" style={{ marginTop: '2rem' }}>
          <h3 className="card-title" style={{ marginBottom: '1rem' }}>Pass Information</h3>
          <div style={{ color: '#94a3b8', lineHeight: '1.6' }}>
            <p style={{ marginBottom: '1rem' }}>Your bus pass provides unlimited access to all university bus routes during the semester. Keep your digital pass accessible on your phone for quick verification.</p>
            <p style={{ marginBottom: '1rem' }}>Pass expires on {busPass ? formatDate(busPass.valid_until) : 'N/A'}. Renewal will be available 14 days before expiration.</p>
            <p>For lost or damaged passes, contact the transport office immediately to request a replacement.</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderRoutes = () => (
    <div className="dashboard-content">
      <div className="card">
        <h2 className="page-heading">All Routes</h2>
        <p className="page-description">Explore all available bus routes and their schedules</p>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '2rem', color: '#94a3b8' }}>
          Loading routes...
        </div>
      ) : routes.length > 0 ? (
        routes.map((route, idx) => (
          <div key={route.id} className="route-card">
            <div className="route-header">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                  <div 
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '10px',
                      background: route.color || '#6366f1',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: '800',
                      fontSize: '1rem',
                      color: '#fff'
                    }}
                  >
                    {route.route_number}
                  </div>
                  <div>
                    <div className="route-name">{route.route_name}</div>
                    <div className="route-description">{route.description}</div>
                  </div>
                </div>
              </div>
              <button className="btn-outline">Track Live</button>
            </div>
          </div>
        ))
      ) : (
        <div style={{ textAlign: 'center', padding: '2rem', color: '#94a3b8' }}>
          No routes available
        </div>
      )}
    </div>
  );

  const renderSettings = () => (
    <div className="dashboard-content">
      <div className="card">
        <h2 className="page-heading">Settings</h2>
        <p className="page-description">Manage your preferences and account settings</p>

        <div className="settings-section">
          <h3 className="settings-title">Notifications</h3>
          
          <div className="settings-item">
            <div className="settings-item-content">
              <div className="settings-item-title">Push Notifications</div>
              <div className="settings-item-description">Receive alerts about bus delays and updates</div>
            </div>
            <div 
              className={`toggle-switch ${notifications ? 'active' : ''}`}
              onClick={() => setNotifications(!notifications)}
            >
              <div className="toggle-slider"></div>
            </div>
          </div>

          <div className="settings-item">
            <div className="settings-item-content">
              <div className="settings-item-title">Email Alerts</div>
              <div className="settings-item-description">Get important updates via email</div>
            </div>
            <div 
              className={`toggle-switch ${emailAlerts ? 'active' : ''}`}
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
              <div className="settings-item-description">Use dark theme for better visibility</div>
            </div>
            <div 
              className={`toggle-switch ${darkMode ? 'active' : ''}`}
              onClick={() => setDarkMode(!darkMode)}
            >
              <div className="toggle-slider"></div>
            </div>
          </div>
        </div>

        <div className="settings-section">
          <h3 className="settings-title">Account</h3>
          
          <div className="settings-item" style={{ cursor: 'pointer' }}>
            <div className="settings-item-content">
              <div className="settings-item-title">Change Password</div>
              <div className="settings-item-description">Update your account password</div>
            </div>
            <ChevronRight className="w-5 h-5" style={{ color: '#94a3b8' }} />
          </div>

          <div className="settings-item" style={{ cursor: 'pointer' }}>
            <div className="settings-item-content">
              <div className="settings-item-title">Privacy Settings</div>
              <div className="settings-item-description">Manage your data and privacy</div>
            </div>
            <ChevronRight className="w-5 h-5" style={{ color: '#94a3b8' }} />
          </div>
        </div>
      </div>
    </div>
  );

  const renderHelp = () => (
    <div className="dashboard-content">
      <div className="card">
        <h2 className="page-heading">Help & Support</h2>
        <p className="page-description">Get assistance with your questions and concerns</p>

        <div className="help-section">
          <div className="help-grid">
            {helpCards.map((card, idx) => (
              <div key={idx} className="help-card-item">
                <div className="help-icon">
                  {card.icon}
                </div>
                <div className="help-card-title">{card.title}</div>
                <div className="help-card-description">{card.description}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="help-section">
          <h3 className="settings-title">Frequently Asked Questions</h3>
          {faqs.map((faq, idx) => (
            <div key={idx} className="faq-item" onClick={() => setSelectedFaq(selectedFaq === idx ? null : idx)}>
              <div className="faq-question">
                {faq.question}
                <ChevronRight 
                  className="w-5 h-5" 
                  style={{ 
                    color: '#94a3b8',
                    transform: selectedFaq === idx ? 'rotate(90deg)' : 'rotate(0)',
                    transition: 'transform 0.2s ease'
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
          <div style={{
            background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
            borderRadius: '16px',
            padding: '2rem',
            textAlign: 'center',
            color: 'white'
          }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem' }}>Still need help?</h3>
            <p style={{ marginBottom: '1.5rem', opacity: 0.9 }}>Our support team is available 24/7 to assist you</p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="btn-primary">Contact Support</button>
              <button className="btn-secondary">Live Chat</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard': return renderDashboard();
      case 'profile': return renderProfile();
      case 'schedule': return renderSchedule();
      case 'pass': return renderPass();
      case 'routes': return renderRoutes();
      case 'settings': return renderSettings();
      case 'help': return renderHelp();
      default: return renderDashboard();
    }
  };

  return (
    <div className="dashboard-layout">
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
        <button className="logout-btn" onClick={handleLogout}>
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </aside>

      <main className="main-content">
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
              <span className="notification-badge">3</span>
            </button>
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