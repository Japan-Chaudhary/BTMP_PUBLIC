'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Users,
  Search,
  Filter,
  Download,
  Eye,
  CheckCircle,
  XCircle,
  Bus,
  MapPin,
  CreditCard,
  AlertCircle,
  RefreshCw,
  UserCheck,
  FileText,
  Calendar,
} from 'lucide-react';

type PassengerData = {
  _id: string;
  id: string;
  name: string;
  enrollmentNo: string;
  email: string;
  phone: string;
  department: string;
  semester: string;
  city: string;
  passNumber: string | null;
  passType: string | null;
  passStatus: 'active' | 'expired' | 'suspended' | 'no pass';
  issueDate: string | null;
  expiryDate: string | null;
  totalTrips: number;
  lastUsed: string | null;
  routeName: string;
  routeNumber: string;
  busNumber: string;
  boardingStop: string;
};

export default function PassengersPage() {
  const [passengers, setPassengers] = useState<PassengerData[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedPassenger, setSelectedPassenger] = useState<PassengerData | null>(null);
  const [viewDetailsModal, setViewDetailsModal] = useState(false);

  const fetchPassengers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/passengers?limit=200');
      const json = await res.json();
      if (json.success) setPassengers(json.data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchPassengers(); }, [fetchPassengers]);

  const filteredPassengers = useMemo(() => {
    return passengers.filter((p) => {
      const q = searchQuery.toLowerCase();
      const matchSearch =
        p.name.toLowerCase().includes(q) ||
        p.enrollmentNo.toLowerCase().includes(q) ||
        p.phone.includes(searchQuery) ||
        p.busNumber.toLowerCase().includes(q);
      const matchStatus = statusFilter === 'all' || p.passStatus === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [passengers, searchQuery, statusFilter]);

  const stats = useMemo(() => {
    const total = passengers.length;
    const active = passengers.filter((p) => p.passStatus === 'active').length;
    const expired = passengers.filter((p) => p.passStatus === 'expired').length;
    const suspended = passengers.filter((p) => p.passStatus === 'suspended').length;
    return { total, active, expired, suspended };
  }, [passengers]);

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'expired': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'suspended': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <div className="space-y-6 max-w-full overflow-x-hidden">
      {/* Header */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Passengers Management</h1>
            <p className="text-slate-400">Live data from MongoDB — students with bus pass information</p>
          </div>
          <div className="flex gap-3">
            <button onClick={fetchPassengers} className="px-3 py-2 bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 flex items-center gap-2 text-sm">
              <RefreshCw className="w-4 h-4" /> Refresh
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        {[
          { label: 'Total Passengers', value: stats.total, icon: <Users className="w-6 h-6 text-blue-400" />, bg: 'bg-blue-500/20' },
          { label: 'Active Passes', value: stats.active, icon: <CheckCircle className="w-6 h-6 text-green-400" />, bg: 'bg-green-500/20' },
          { label: 'Expired Passes', value: stats.expired, icon: <XCircle className="w-6 h-6 text-orange-400" />, bg: 'bg-orange-500/20' },
          { label: 'Suspended', value: stats.suspended, icon: <AlertCircle className="w-6 h-6 text-yellow-400" />, bg: 'bg-yellow-500/20' },
        ].map((s, i) => (
          <div key={i} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${s.bg} rounded-xl flex items-center justify-center`}>{s.icon}</div>
              <div className="text-xs text-slate-400 font-medium">{s.label}</div>
            </div>
            <div className="text-2xl font-bold text-white">{s.value}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-4 flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, enrollment no, phone, bus number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <div className="flex items-center gap-3">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="expired">Expired</option>
            <option value="suspended">Suspended</option>
            <option value="no pass">No Pass</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden">
        {loading ? (
          <div className="text-center py-12 text-slate-400">Loading passengers from database…</div>
        ) : filteredPassengers.length === 0 ? (
          <div className="text-center py-12">
            <AlertCircle className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-400">No passengers found{passengers.length === 0 ? '. No students registered yet.' : ' matching your search.'}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  {['Student Details', 'Route & Bus', 'Boarding Stop', 'Pass Status', 'Total Rides', 'Actions'].map((h) => (
                    <th key={h} className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {filteredPassengers.map((passenger) => (
                  <tr key={passenger._id} className="hover:bg-slate-700/30 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-purple-400">{passenger.name.charAt(0)}</span>
                        </div>
                        <div>
                          <p className="font-medium text-white">{passenger.name}</p>
                          <p className="text-sm text-slate-400">{passenger.enrollmentNo}</p>
                          <p className="text-xs text-slate-400">{passenger.department} • {passenger.semester}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium bg-purple-500/20 text-purple-400 border border-purple-500/30 rounded-full mb-1">
                          {passenger.routeNumber !== 'N/A' ? passenger.routeNumber : '—'}
                        </span>
                        <p className="text-sm text-white">{passenger.routeName}</p>
                        <p className="text-sm text-slate-400 flex items-center gap-1">
                          <Bus className="w-3 h-3" /> {passenger.busNumber}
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
                        {passenger.expiryDate && (
                          <p className="text-xs text-slate-400 mt-1">Exp: {new Date(passenger.expiryDate).toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata' })}</p>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="text-lg font-bold text-purple-400">{passenger.totalTrips}</p>
                      <p className="text-xs text-slate-400">total rides</p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        className="p-2 text-purple-400 hover:text-purple-300 hover:bg-purple-500/10 rounded-lg transition-colors"
                        onClick={() => { setSelectedPassenger(passenger); setViewDetailsModal(true); }}
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Details Modal */}
      {viewDetailsModal && selectedPassenger && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setViewDetailsModal(false)}>
          <div className="bg-slate-800 border border-slate-700 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-slate-700">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">Passenger Details</h2>
                <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg" onClick={() => setViewDetailsModal(false)}>✕</button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              {/* Student Info */}
              <div className="bg-slate-700/30 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-purple-400" /> Student Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    ['Name', selectedPassenger.name],
                    ['Enrollment No', selectedPassenger.enrollmentNo],
                    ['Phone', selectedPassenger.phone],
                    ['Department', selectedPassenger.department],
                    ['Academic Year', selectedPassenger.semester],
                    ['City', selectedPassenger.city],
                  ].map(([label, val]) => (
                    <div key={String(label)}>
                      <div className="text-xs text-slate-400 mb-1">{label}</div>
                      <div className="text-sm font-medium text-white">{val || '—'}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Route Info */}
              <div className="bg-slate-700/30 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Bus className="w-5 h-5 text-purple-400" /> Route & Bus Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    ['Route Number', selectedPassenger.routeNumber],
                    ['Route Name', selectedPassenger.routeName],
                    ['Bus Number', selectedPassenger.busNumber],
                    ['Boarding Stop', selectedPassenger.boardingStop],
                  ].map(([label, val]) => (
                    <div key={String(label)}>
                      <div className="text-xs text-slate-400 mb-1">{label}</div>
                      <div className="text-sm font-medium text-white">{val || '—'}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pass Info */}
              <div className="bg-slate-700/30 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-purple-400" /> Pass Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Pass Number</div>
                    <div className="text-sm font-medium text-white">{selectedPassenger.passNumber ?? '—'}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Status</div>
                    <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border rounded-full ${getStatusBadgeClass(selectedPassenger.passStatus)}`}>
                      {selectedPassenger.passStatus}
                    </span>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Pass Type</div>
                    <div className="text-sm font-medium text-white capitalize">{selectedPassenger.passType ?? '—'}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Issue Date</div>
                    <div className="text-sm font-medium text-white">
                      {selectedPassenger.issueDate ? new Date(selectedPassenger.issueDate).toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata' }) : '—'}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Expiry Date</div>
                    <div className="text-sm font-medium text-white">
                      {selectedPassenger.expiryDate ? new Date(selectedPassenger.expiryDate).toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata' }) : '—'}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Total Rides</div>
                    <div className="text-lg font-bold text-purple-400">{selectedPassenger.totalTrips}</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-slate-700 flex justify-end">
              <button className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700" onClick={() => setViewDetailsModal(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}