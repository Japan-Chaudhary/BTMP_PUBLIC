"use client";

import { useState, useEffect, useCallback } from "react";
import {
  ScanLine,
  RefreshCw,
  Filter,
  Search,
  Clock,
  User,
  MapPin,
  Bus,
  Calendar,
  AlertTriangle,
} from "lucide-react";

interface AttendanceRecord {
  _id: string;
  studentName: string;
  enrollmentNumber: string;
  routeName: string;
  busNumber: string;
  scannedAt: string;
}

interface RouteData {
  _id: string;
  routeName: string;
  routeNumber: string;
}

export default function AttendancePage() {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [routes, setRoutes] = useState<RouteData[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterRoute, setFilterRoute] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const fetchRecords = useCallback(async () => {
    setLoading(true);
    try {
      let url = "/api/attendance?limit=200";
      if (filterRoute) url += `&routeId=${filterRoute}`;
      const res = await fetch(url);
      const json = await res.json();
      if (json.success) setRecords(json.data);
    } finally {
      setLoading(false);
    }
  }, [filterRoute]);

  const fetchRoutes = useCallback(async () => {
    try {
      const res = await fetch("/api/routes?active=true");
      const json = await res.json();
      if (json.success) setRoutes(json.data);
    } catch {
      /* silently fail */
    }
  }, []);

  useEffect(() => {
    fetchRecords();
    fetchRoutes();
  }, [fetchRecords, fetchRoutes]);

  const formatDateTime = (dateStr: string) => {
    return new Date(dateStr).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getTimeAgo = (dateStr: string) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours < 1) return "Just now";
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  const filtered = records.filter((r) => {
    const q = searchQuery.toLowerCase();
    return (
      r.studentName.toLowerCase().includes(q) ||
      r.enrollmentNumber.toLowerCase().includes(q) ||
      r.routeName.toLowerCase().includes(q)
    );
  });

  const todayCount = records.filter((r) => {
    const scanDate = new Date(r.scannedAt).toDateString();
    return scanDate === new Date().toDateString();
  }).length;

  const stats = [
    { label: "Total Records", value: records.length, color: "#6366f1" },
    { label: "Today's Scans", value: todayCount, color: "#10b981" },
    {
      label: "Unique Students",
      value: new Set(records.map((r) => r.enrollmentNumber)).size,
      color: "#f59e0b",
    },
  ];

  return (
    <div className="space-y-6 max-w-full overflow-x-hidden">
      {/* Header */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Attendance Records
            </h1>
            <p className="text-slate-400">
              QR scan attendance data — records auto-expire after 2 days
            </p>
          </div>
          <button
            onClick={fetchRecords}
            className="px-3 py-2 bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 flex items-center gap-2 text-sm"
          >
            <RefreshCw className="w-4 h-4" /> Refresh
          </button>
        </div>
      </div>

      {/* Info Banner */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-amber-300">
          Attendance records are automatically deleted after <strong>2 days</strong> from the scan timestamp.
          This is managed by MongoDB&apos;s TTL index.
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {stats.map((s, i) => (
          <div
            key={i}
            className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${s.color}20` }}
              >
                <ScanLine className="w-6 h-6" style={{ color: s.color }} />
              </div>
              <div className="text-xs text-slate-400 font-medium">
                {s.label}
              </div>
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
            placeholder="Search by student name or enrollment…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <div className="flex items-center gap-3">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={filterRoute}
            onChange={(e) => setFilterRoute(e.target.value)}
            className="px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="">All Routes</option>
            {routes.map((route) => (
              <option key={route._id} value={route._id}>
                {route.routeNumber} — {route.routeName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Records Table */}
      {loading ? (
        <div className="text-center py-12 text-slate-400">
          Loading attendance records…
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12">
          <ScanLine className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <p className="text-slate-500">
            No attendance records found. Records appear here when students scan
            QR codes.
          </p>
        </div>
      ) : (
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left px-6 py-4 text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Student
                  </th>
                  <th className="text-left px-6 py-4 text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Enrollment
                  </th>
                  <th className="text-left px-6 py-4 text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Route
                  </th>
                  <th className="text-left px-6 py-4 text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Bus
                  </th>
                  <th className="text-left px-6 py-4 text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Scanned At
                  </th>
                  <th className="text-left px-6 py-4 text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Expires
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/50">
                {filtered.map((record) => (
                  <tr
                    key={record._id}
                    className="hover:bg-slate-700/30 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
                          <User className="w-4 h-4 text-purple-400" />
                        </div>
                        <span className="text-white font-medium">
                          {record.studentName}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-300">
                      {record.enrollmentNumber}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                        <span className="text-slate-300">
                          {record.routeName}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Bus className="w-3.5 h-3.5 text-green-400" />
                        <span className="text-slate-300">
                          {record.busNumber || "—"}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-blue-400" />
                        <div>
                          <div className="text-slate-300">
                            {formatDateTime(record.scannedAt)}
                          </div>
                          <div className="text-xs text-slate-500">
                            {getTimeAgo(record.scannedAt)}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-amber-400" />
                        <span className="text-xs text-amber-400">
                          {getTimeAgo(record.scannedAt) === "Just now"
                            ? "in 2 days"
                            : (() => {
                                const expiresAt =
                                  new Date(record.scannedAt).getTime() +
                                  2 * 24 * 60 * 60 * 1000;
                                const remaining = expiresAt - Date.now();
                                if (remaining <= 0) return "Expiring soon";
                                const h = Math.floor(
                                  remaining / (1000 * 60 * 60)
                                );
                                if (h < 24) return `in ${h}h`;
                                return `in ${Math.floor(h / 24)}d ${h % 24}h`;
                              })()}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
