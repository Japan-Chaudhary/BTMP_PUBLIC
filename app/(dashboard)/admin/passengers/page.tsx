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
      case 'active': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'expired': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'suspended': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getPaymentBadgeClass = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'pending': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'overdue': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const handleViewDetails = (passenger: PassengerData) => {
    setSelectedPassenger(passenger);
    setViewDetailsModal(true);
  };

  return (
    <div className="space-y-6 max-w-full overflow-x-hidden">
      {/* Header */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Passengers Management</h1>
            <p className="text-slate-400">Manage all passengers with 6-month semester bus passes</p>
          </div>
          <button className="px-4 py-2 bg-linear-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Data
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:shadow-lg hover:shadow-slate-900/20 transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-400" />
            </div>
            <div className="text-xs text-slate-400 font-medium">Total</div>
          </div>
          <div className="text-2xl font-bold text-white mb-1">{stats.total}</div>
          <div className="text-xs text-slate-400">Passengers</div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:shadow-lg hover:shadow-slate-900/20 transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
            <div className="text-xs text-slate-400 font-medium">Active</div>
          </div>
          <div className="text-2xl font-bold text-white mb-1">{stats.active}</div>
          <div className="text-xs text-slate-400">Passes</div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:shadow-lg hover:shadow-slate-900/20 transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center">
              <XCircle className="w-6 h-6 text-orange-400" />
            </div>
            <div className="text-xs text-slate-400 font-medium">Expired</div>
          </div>
          <div className="text-2xl font-bold text-white mb-1">{stats.expired}</div>
          <div className="text-xs text-slate-400">Passes</div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:shadow-lg hover:shadow-slate-900/20 transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-purple-400" />
            </div>
            <div className="text-xs text-slate-400 font-medium">Revenue</div>
          </div>
          <div className="text-2xl font-bold text-white mb-1">₹{(stats.totalRevenue / 1000).toFixed(1)}k</div>
          <div className="text-xs text-slate-400">Total</div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, enrollment no, email, bus number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-400" />
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="expired">Expired</option>
                <option value="suspended">Suspended</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <Bus className="w-4 h-4 text-slate-400" />
              <select 
                value={routeFilter}
                onChange={(e) => setRouteFilter(e.target.value)}
                className="px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Routes</option>
                {uniqueRoutes.map(route => (
                  <option key={route} value={route}>{route}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-4">
        <p className="text-slate-300">
          Showing <span className="font-semibold text-white">{filteredPassengers.length}</span> of{' '}
          <span className="font-semibold text-white">{stats.total}</span> passengers
        </p>
      </div>

      {/* Passengers Table */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Student Details
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Route & Bus
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Boarding Point
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Pass Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Payment
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Rides
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {filteredPassengers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12">
                    <AlertCircle className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                    <p className="text-slate-400">No passengers found matching your criteria</p>
                  </td>
                </tr>
              ) : (
                filteredPassengers.map((passenger) => (
                  <tr key={passenger.id} className="hover:bg-slate-700/30 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-purple-400">
                            {passenger.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-white">{passenger.name}</p>
                          <p className="text-sm text-slate-400">{passenger.enrollmentNo}</p>
                          <p className="text-xs text-slate-400">{passenger.department} • Sem {passenger.semester}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium bg-purple-500/20 text-purple-400 border border-purple-500/30 rounded-full mb-1">
                          {passenger.routeNumber}
                        </span>
                        <p className="text-sm text-white">{passenger.routeName}</p>
                        <p className="text-sm text-slate-400 flex items-center gap-1">
                          <Bus className="w-3 h-3" />
                          {passenger.busNumber}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-purple-400" />
                        <span className="text-white">{passenger.boardingStop}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border rounded-full ${getStatusBadgeClass(passenger.passStatus)}`}>
                          {passenger.passStatus}
                        </span>
                        <p className="text-xs text-slate-400 mt-1">Exp: {new Date(passenger.expiryDate).toLocaleDateString()}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border rounded-full ${getPaymentBadgeClass(passenger.paymentStatus)}`}>
                          {passenger.paymentStatus}
                        </span>
                        <p className="text-sm text-white mt-1">₹{passenger.amountPaid.toLocaleString()}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <p className="text-lg font-bold text-purple-400">{passenger.totalRides}</p>
                        <p className="text-xs text-slate-400">total rides</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <button 
                          className="p-2 text-purple-400 hover:text-purple-300 hover:bg-purple-500/10 rounded-lg transition-colors"
                          onClick={() => handleViewDetails(passenger)}
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded-lg transition-colors" title="Edit">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors" title="Delete">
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
      </div>

      {/* Details Modal */}
      {viewDetailsModal && selectedPassenger && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setViewDetailsModal(false)}>
          <div className="bg-slate-800 border border-slate-700 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-slate-700">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">Passenger Details</h2>
                <button 
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors"
                  onClick={() => setViewDetailsModal(false)}
                >
                  ×
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Student Info Section */}
              <div className="bg-slate-700/30 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-purple-400" />
                  Student Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Name</div>
                    <div className="text-sm font-medium text-white">{selectedPassenger.name}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Enrollment No</div>
                    <div className="text-sm font-medium text-white">{selectedPassenger.enrollmentNo}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Email</div>
                    <div className="text-sm font-medium text-white">{selectedPassenger.email}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Phone</div>
                    <div className="text-sm font-medium text-white">{selectedPassenger.phone}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Department</div>
                    <div className="text-sm font-medium text-white">{selectedPassenger.department}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Semester</div>
                    <div className="text-sm font-medium text-white">{selectedPassenger.semester}</div>
                  </div>
                </div>
              </div>

              {/* Route Info Section */}
              <div className="bg-slate-700/30 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Bus className="w-5 h-5 text-purple-400" />
                  Route & Bus Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Route Number</div>
                    <div className="text-sm font-medium text-white">
                      <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium bg-purple-500/20 text-purple-400 border border-purple-500/30 rounded-full">
                        {selectedPassenger.routeNumber}
                      </span>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Route Name</div>
                    <div className="text-sm font-medium text-white">{selectedPassenger.routeName}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Bus Number</div>
                    <div className="text-sm font-medium text-white">{selectedPassenger.busNumber}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Boarding Stop</div>
                    <div className="text-sm font-medium text-white capitalize">{selectedPassenger.boardingStop}</div>
                  </div>
                </div>
              </div>

              {/* Pass Info Section */}
              <div className="bg-slate-700/30 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-purple-400" />
                  Pass Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Pass Type</div>
                    <div className="text-sm font-medium text-white">6-Month Semester Pass</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Status</div>
                    <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border rounded-full ${getStatusBadgeClass(selectedPassenger.passStatus)}`}>
                      {selectedPassenger.passStatus}
                    </span>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Issue Date</div>
                    <div className="text-sm font-medium text-white">
                      {new Date(selectedPassenger.issueDate).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Expiry Date</div>
                    <div className="text-sm font-medium text-white">
                      {new Date(selectedPassenger.expiryDate).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Amount Paid</div>
                    <div className="text-sm font-medium text-white">₹{selectedPassenger.amountPaid.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Payment Status</div>
                    <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border rounded-full ${getPaymentBadgeClass(selectedPassenger.paymentStatus)}`}>
                      {selectedPassenger.paymentStatus}
                    </span>
                  </div>
                </div>
              </div>

              {/* Usage Stats */}
              <div className="bg-slate-700/30 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-purple-400" />
                  Usage Statistics
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Total Rides</div>
                    <div className="text-lg font-bold text-purple-400">
                      {selectedPassenger.totalRides}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Last Ride</div>
                    <div className="text-sm font-medium text-white">
                      {new Date(selectedPassenger.lastRideDate).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-slate-700 flex justify-end gap-4">
              <button className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors" onClick={() => setViewDetailsModal(false)}>
                Close
              </button>
              <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2">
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