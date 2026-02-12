'use client';

import { useState, useMemo } from 'react';
import {
  Users,
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  Calendar,
  Bus,
  MapPin,
  Phone,
  Mail,
  CreditCard,
  AlertCircle,
  ChevronDown,
  UserCheck,
  FileText,
} from 'lucide-react';
import './passengers.css';

type PassengerData = {
  id: string;
  name: string;
  enrollmentNo: string;
  email: string;
  phone: string;
  department: string;
  semester: number;
  routeNumber: string;
  routeName: string;
  busNumber: string;
  boardingStop: string;
  passType: '6-month';
  passStatus: 'active' | 'expired' | 'suspended';
  issueDate: string;
  expiryDate: string;
  amountPaid: number;
  paymentStatus: 'paid' | 'pending' | 'overdue';
  lastRideDate: string;
  totalRides: number;
};

const DUMMY_PASSENGERS: PassengerData[] = [
  {
    id: 'P001',
    name: 'Zils PATEL',
    enrollmentNo: '21BCS001',
    email: 'rajesh.kumar@university.edu',
    phone: '+91 98765 43210',
    department: 'Computer Science',
    semester: 6,
    routeNumber: 'R-101',
    routeName: 'Deesa',
    busNumber: 'GJ-24-AB-1234',
    boardingStop: 'kanodar',
    passType: '6-month',
    passStatus: 'active',
    issueDate: '2026-01-15',
    expiryDate: '2026-07-15',
    amountPaid: 8500,
    paymentStatus: 'paid',
    lastRideDate: '2026-02-12',
    totalRides: 48,
  },
  {
    id: 'P002',
    name: 'Marvin Patel',
    enrollmentNo: '21BEC023',
    email: 'priya.patel@university.edu',
    phone: '+91 98123 45678',
    department: 'Electronics',
    semester: 4,
    routeNumber: 'R-102',
    routeName: 'Palanpur',
    busNumber: 'GJ-24-CD-5678',
    boardingStop: 'siddpur',
    passType: '6-month',
    passStatus: 'active',
    issueDate: '2026-01-10',
    expiryDate: '2026-07-10',
    amountPaid: 7200,
    paymentStatus: 'paid',
    lastRideDate: '2026-02-11',
    totalRides: 52,
  },
  {
    id: 'P003',
    name: 'Hetvi Dedania',
    enrollmentNo: '22BME045',
    email: 'amit.shah@university.edu',
    phone: '+91 99887 76543',
    department: 'Mechanical',
    semester: 2,
    routeNumber: 'R-101',
    routeName: 'Deesa',
    busNumber: 'GJ-24-AB-1234',
    boardingStop: 'siddpur',
    passType: '6-month',
    passStatus: 'active',
    issueDate: '2026-01-20',
    expiryDate: '2026-07-20',
    amountPaid: 8500,
    paymentStatus: 'paid',
    lastRideDate: '2026-02-12',
    totalRides: 42,
  },
  {
    id: 'P004',
    name: 'Ravi',
    enrollmentNo: '21BCE067',
    email: 'sneha.joshi@university.edu',
    phone: '+91 97654 32109',
    department: 'Civil',
    semester: 6,
    routeNumber: 'R-103',
    routeName: 'Meshana',
    busNumber: 'GJ-24-EF-9012',
    boardingStop: 'Kherva',
    passType: '6-month',
    passStatus: 'suspended',
    issueDate: '2026-01-05',
    expiryDate: '2026-07-05',
    amountPaid: 1500,
    paymentStatus: 'pending',
    lastRideDate: '2026-02-08',
    totalRides: 35,
  },
  {
    id: 'P005',
    name: 'Japan Chaudhari',
    enrollmentNo: '20BIT089',
    email: 'vikram.singh@university.edu',
    phone: '+91 96543 21098',
    department: 'Information Tech',
    semester: 8,
    routeNumber: 'R-102',
    routeName: 'Palanpur',
    busNumber: 'GJ-24-CD-5678',
    boardingStop: 'Green Park',
    passType: '6-month',
    passStatus: 'active',
    issueDate: '2026-01-08',
    expiryDate: '2026-07-08',
    amountPaid: 7200,
    paymentStatus: 'paid',
    lastRideDate: '2026-02-12',
    totalRides: 55,
  },
  {
    id: 'P006',
    name: 'Krish',
    enrollmentNo: '22BCS112',
    email: 'neha.verma@university.edu',
    phone: '+91 95432 10987',
    department: 'Computer Science',
    semester: 2,
    routeNumber: 'R-101',
    routeName: 'Deesa',
    busNumber: 'GJ-24-AB-1234',
    boardingStop: 'Aroma circle (Palanpur)',
    passType: '6-month',
    passStatus: 'expired',
    issueDate: '2025-08-01',
    expiryDate: '2026-02-01',
    amountPaid: 8500,
    paymentStatus: 'paid',
    lastRideDate: '2026-01-30',
    totalRides: 98,
  },
  {
    id: 'P007',
    name: 'Priya Mehta',
    enrollmentNo: '21BEE134',
    email: 'karan.mehta@university.edu',
    phone: '+91 94321 09876',
    department: 'Electrical',
    semester: 6,
    routeNumber: 'R-102',
    routeName: 'Palanpur',
    busNumber: 'GJ-24-CD-5678',
    boardingStop: 'unjha',
    passType: '6-month',
    passStatus: 'active',
    issueDate: '2026-01-12',
    expiryDate: '2026-07-12',
    amountPaid: 7200,
    paymentStatus: 'paid',
    lastRideDate: '2026-02-11',
    totalRides: 50,
  },
  {
    id: 'P008',
    name: 'Divya Sharma',
    enrollmentNo: '22BCE156',
    email: 'divya.sharma@university.edu',
    phone: '+91 93210 98765',
    department: 'Civil',
    semester: 2,
    routeNumber: 'R-103',
    routeName: 'Meshana',
    busNumber: 'GJ-24-EF-9012',
    boardingStop: 'RTO',
    passType: '6-month',
    passStatus: 'active',
    issueDate: '2026-01-18',
    expiryDate: '2026-07-18',
    amountPaid: 1500,
    paymentStatus: 'overdue',
    lastRideDate: '2026-02-10',
    totalRides: 44,
  },
];

export default function PassengersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'expired' | 'suspended'>('all');
  const [routeFilter, setRouteFilter] = useState<string>('all');
  const [selectedPassenger, setSelectedPassenger] = useState<PassengerData | null>(null);
  const [viewDetailsModal, setViewDetailsModal] = useState(false);

  const uniqueRoutes = useMemo(() => {
    const routes = new Set(DUMMY_PASSENGERS.map(p => p.routeNumber));
    return Array.from(routes).sort();
  }, []);

  const filteredPassengers = useMemo(() => {
    return DUMMY_PASSENGERS.filter(passenger => {
      const matchesSearch = 
        passenger.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        passenger.enrollmentNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
        passenger.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        passenger.busNumber.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus = statusFilter === 'all' || passenger.passStatus === statusFilter;
      const matchesRoute = routeFilter === 'all' || passenger.routeNumber === routeFilter;

      return matchesSearch && matchesStatus && matchesRoute;
    });
  }, [searchQuery, statusFilter, routeFilter]);

  const stats = useMemo(() => {
    const total = DUMMY_PASSENGERS.length;
    const active = DUMMY_PASSENGERS.filter(p => p.passStatus === 'active').length;
    const expired = DUMMY_PASSENGERS.filter(p => p.passStatus === 'expired').length;
    const suspended = DUMMY_PASSENGERS.filter(p => p.passStatus === 'suspended').length;
    const totalRevenue = DUMMY_PASSENGERS.reduce((sum, p) => sum + p.amountPaid, 0);

    return { total, active, expired, suspended, totalRevenue };
  }, []);

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'active': return 'status-active';
      case 'expired': return 'status-expired';
      case 'suspended': return 'status-suspended';
      default: return '';
    }
  };

  const getPaymentBadgeClass = (status: string) => {
    switch (status) {
      case 'paid': return 'payment-paid';
      case 'pending': return 'payment-pending';
      case 'overdue': return 'payment-overdue';
      default: return '';
    }
  };

  const handleViewDetails = (passenger: PassengerData) => {
    setSelectedPassenger(passenger);
    setViewDetailsModal(true);
  };

  return (
    <div className="passengers-page">
      
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Passengers Management</h1>
          <p className="page-subtitle">Manage all passengers with 6-month semester bus passes</p>
        </div>
        <button className="btn-primary">
          <Download className="w-4 h-4" />
          Export Data
        </button>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-content">
            <div>
              <p className="stat-label">Total Passengers</p>
              <p className="stat-value">{stats.total}</p>
            </div>
            <div className="stat-icon stat-icon-blue">
              <Users className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-content">
            <div>
              <p className="stat-label">Active Passes</p>
              <p className="stat-value">{stats.active}</p>
            </div>
            <div className="stat-icon stat-icon-green">
              <CheckCircle className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-content">
            <div>
              <p className="stat-label">Expired Passes</p>
              <p className="stat-value">{stats.expired}</p>
            </div>
            <div className="stat-icon stat-icon-orange">
              <XCircle className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-content">
            <div>
              <p className="stat-label">Total Revenue</p>
              <p className="stat-value">₹{(stats.totalRevenue / 1000).toFixed(1)}k</p>
            </div>
            <div className="stat-icon stat-icon-purple">
              <CreditCard className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="filters-section">
        <div className="search-wrapper">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search by name, enrollment no, email, bus number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <div className="filter-item">
            <Filter className="w-4 h-4 text-slate-400" />
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="filter-select"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="expired">Expired</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>

          <div className="filter-item">
            <Bus className="w-4 h-4 text-slate-400" />
            <select 
              value={routeFilter}
              onChange={(e) => setRouteFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Routes</option>
              {uniqueRoutes.map(route => (
                <option key={route} value={route}>{route}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="results-info">
        <p>
          Showing <span className="font-semibold text-white">{filteredPassengers.length}</span> of{' '}
          <span className="font-semibold text-white">{stats.total}</span> passengers
        </p>
      </div>

      {/* Passengers Table */}
      <div className="table-container">
        <table className="passengers-table">
          <thead>
            <tr>
              <th>Student Details</th>
              <th>Route & Bus</th>
              <th>Boarding Point</th>
              <th>Pass Status</th>
              <th>Payment</th>
              <th>Rides</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPassengers.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-12">
                  <AlertCircle className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                  <p className="text-slate-400">No passengers found matching your criteria</p>
                </td>
              </tr>
            ) : (
              filteredPassengers.map((passenger) => (
                <tr key={passenger.id}>
                  <td>
                    <div className="student-info">
                      <div className="student-avatar">
                        {passenger.name.charAt(0)}
                      </div>
                      <div>
                        <p className="student-name">{passenger.name}</p>
                        <p className="student-detail">{passenger.enrollmentNo}</p>
                        <p className="student-detail text-xs">{passenger.department} • Sem {passenger.semester}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="route-info">
                      <span className="route-badge">{passenger.routeNumber}</span>
                      <p className="route-name">{passenger.routeName}</p>
                      <p className="bus-number">
                        <Bus className="w-3 h-3" />
                        {passenger.busNumber}
                      </p>
                    </div>
                  </td>
                  <td>
                    <div className="boarding-info">
                      <MapPin className="w-4 h-4 text-purple-400" />
                      <span>{passenger.boardingStop}</span>
                    </div>
                  </td>
                  <td>
                    <div className="status-column">
                      <span className={`status-badge ${getStatusBadgeClass(passenger.passStatus)}`}>
                        {passenger.passStatus}
                      </span>
                      <p className="status-date">Exp: {new Date(passenger.expiryDate).toLocaleDateString()}</p>
                    </div>
                  </td>
                  <td>
                    <div className="payment-column">
                      <span className={`payment-badge ${getPaymentBadgeClass(passenger.paymentStatus)}`}>
                        {passenger.paymentStatus}
                      </span>
                      <p className="payment-amount">₹{passenger.amountPaid.toLocaleString()}</p>
                    </div>
                  </td>
                  <td>
                    <div className="rides-column">
                      <p className="rides-count">{passenger.totalRides}</p>
                      <p className="rides-label">total rides</p>
                    </div>
                  </td>
                  <td>
                    <div className="actions-cell">
                      <button 
                        className="action-btn action-btn-view"
                        onClick={() => handleViewDetails(passenger)}
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="action-btn action-btn-edit" title="Edit">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="action-btn action-btn-delete" title="Delete">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Details Modal */}
      {viewDetailsModal && selectedPassenger && (
        <div className="modal-overlay" onClick={() => setViewDetailsModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Passenger Details</h2>
              <button 
                className="modal-close"
                onClick={() => setViewDetailsModal(false)}
              >
                ×
              </button>
            </div>

            <div className="modal-body">
              {/* Student Info Section */}
              <div className="detail-section">
                <h3 className="section-title">
                  <UserCheck className="w-5 h-5" />
                  Student Information
                </h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Name</span>
                    <span className="detail-value">{selectedPassenger.name}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Enrollment No</span>
                    <span className="detail-value">{selectedPassenger.enrollmentNo}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Email</span>
                    <span className="detail-value">{selectedPassenger.email}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Phone</span>
                    <span className="detail-value">{selectedPassenger.phone}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Department</span>
                    <span className="detail-value">{selectedPassenger.department}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Semester</span>
                    <span className="detail-value">{selectedPassenger.semester}</span>
                  </div>
                </div>
              </div>

              {/* Route Info Section */}
              <div className="detail-section">
                <h3 className="section-title">
                  <Bus className="w-5 h-5" />
                  Route & Bus Information
                </h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Route Number</span>
                    <span className="detail-value">
                      <span className="route-badge">{selectedPassenger.routeNumber}</span>
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Route Name</span>
                    <span className="detail-value">{selectedPassenger.routeName}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Bus Number</span>
                    <span className="detail-value">{selectedPassenger.busNumber}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Boarding Stop</span>
                    <span className="detail-value capitalize">{selectedPassenger.boardingStop}</span>
                  </div>
                </div>
              </div>

              {/* Pass Info Section */}
              <div className="detail-section">
                <h3 className="section-title">
                  <FileText className="w-5 h-5" />
                  Pass Information
                </h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Pass Type</span>
                    <span className="detail-value">6-Month Semester Pass</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Status</span>
                    <span className={`status-badge ${getStatusBadgeClass(selectedPassenger.passStatus)}`}>
                      {selectedPassenger.passStatus}
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Issue Date</span>
                    <span className="detail-value">
                      {new Date(selectedPassenger.issueDate).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Expiry Date</span>
                    <span className="detail-value">
                      {new Date(selectedPassenger.expiryDate).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Amount Paid</span>
                    <span className="detail-value">₹{selectedPassenger.amountPaid.toLocaleString()}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Payment Status</span>
                    <span className={`payment-badge ${getPaymentBadgeClass(selectedPassenger.paymentStatus)}`}>
                      {selectedPassenger.paymentStatus}
                    </span>
                  </div>
                </div>
              </div>

              {/* Usage Stats */}
              <div className="detail-section">
                <h3 className="section-title">
                  <Calendar className="w-5 h-5" />
                  Usage Statistics
                </h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Total Rides</span>
                    <span className="detail-value text-lg font-bold text-purple-400">
                      {selectedPassenger.totalRides}
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Last Ride</span>
                    <span className="detail-value">
                      {new Date(selectedPassenger.lastRideDate).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setViewDetailsModal(false)}>
                Close
              </button>
              <button className="btn-primary">
                <Edit className="w-4 h-4" />
                Edit Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}