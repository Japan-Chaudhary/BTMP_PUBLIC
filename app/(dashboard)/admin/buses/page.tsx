"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Bus,
  Plus,
  Search,
  Filter,
  Edit2,
  Trash2,
  X,
  CheckCircle2,
  AlertCircle,
  Clock,
  MapPin,
  RefreshCw,
} from "lucide-react";

interface BusData {
  _id: string;
  busNumber: string;
  routeId: string;
  routeName: string;
  nextStop: string;
  status: "active" | "inactive" | "maintenance";
  estimatedTime: string;
  capacity: number;
  currentPassengers?: number;
}

interface RouteOption {
  _id: string;
  routeName: string;
  routeNumber: string;
}

const EMPTY_FORM = {
  busNumber: "",
  routeId: "",
  routeName: "",
  nextStop: "",
  status: "active",
  estimatedTime: "5 min",
  capacity: 50,
};

const STATUS_BADGE: Record<string, string> = {
  active: "bg-green-500/20 text-green-400 border-green-500/30",
  inactive: "bg-red-500/20 text-red-400 border-red-500/30",
  maintenance: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
};

const STATUS_ICON: Record<string, React.ReactNode> = {
  active: <CheckCircle2 className="w-4 h-4" />,
  maintenance: <AlertCircle className="w-4 h-4" />,
  inactive: <Clock className="w-4 h-4" />,
};

export default function BusesPage() {
  const [buses, setBuses] = useState<BusData[]>([]);
  const [routes, setRoutes] = useState<RouteOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedBus, setSelectedBus] = useState<BusData | null>(null);
  const [formData, setFormData] = useState<typeof EMPTY_FORM>({ ...EMPTY_FORM });

  // ── Fetch ──────────────────────────────────────────────────────────────────
  const fetchBuses = useCallback(async () => {
    setLoading(true);
    try {
      const [busRes, routeRes] = await Promise.all([
        fetch("/api/buses?limit=100"),
        fetch("/api/routes"),
      ]);
      const [busJson, routeJson] = await Promise.all([busRes.json(), routeRes.json()]);
      if (busJson.success) setBuses(busJson.data);
      if (routeJson.success) setRoutes(routeJson.data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchBuses(); }, [fetchBuses]);

  // ── Helpers ────────────────────────────────────────────────────────────────
  const handleRouteSelect = (routeId: string) => {
    const route = routes.find((r) => r._id === routeId);
    setFormData((f) => ({ ...f, routeId, routeName: route?.routeName ?? "" }));
  };

  const resetForm = () => setFormData({ ...EMPTY_FORM });

  // ── Add ────────────────────────────────────────────────────────────────────
  const handleAddBus = async () => {
    if (!formData.busNumber || !formData.routeId) {
      alert("Bus number and route are required."); return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/buses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const json = await res.json();
      if (json.success) { setShowAddModal(false); resetForm(); fetchBuses(); }
      else alert(json.message || "Failed to add bus.");
    } finally { setSubmitting(false); }
  };

  // ── Edit ───────────────────────────────────────────────────────────────────
  const openEdit = (bus: BusData) => {
    setSelectedBus(bus);
    setFormData({
      busNumber: bus.busNumber,
      routeId: bus.routeId,
      routeName: bus.routeName,
      nextStop: bus.nextStop,
      status: bus.status,
      estimatedTime: bus.estimatedTime,
      capacity: bus.capacity,
    });
    setShowEditModal(true);
  };

  const handleEditBus = async () => {
    if (!selectedBus) return;
    setSubmitting(true);
    try {
      const res = await fetch(`/api/buses/${selectedBus._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const json = await res.json();
      if (json.success) { setShowEditModal(false); setSelectedBus(null); resetForm(); fetchBuses(); }
      else alert(json.message || "Failed to update bus.");
    } finally { setSubmitting(false); }
  };

  // ── Delete ─────────────────────────────────────────────────────────────────
  const handleDeleteBus = async (id: string, busNumber: string) => {
    if (!confirm(`Delete bus ${busNumber}? This cannot be undone.`)) return;
    try {
      const res = await fetch(`/api/buses/${id}`, { method: "DELETE" });
      const json = await res.json();
      if (json.success) fetchBuses();
      else alert(json.message || "Failed to delete bus.");
    } catch { alert("Network error."); }
  };

  const filtered = buses.filter((b) => {
    const q = searchQuery.toLowerCase();
    const matchSearch = b.busNumber.toLowerCase().includes(q) || b.routeName.toLowerCase().includes(q) || b.nextStop.toLowerCase().includes(q);
    const matchStatus = filterStatus === "all" || b.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const stats = [
    { label: "Total Buses", value: buses.length, color: "#6366f1" },
    { label: "Active", value: buses.filter((b) => b.status === "active").length, color: "#10b981" },
    { label: "Inactive / Maintenance", value: buses.filter((b) => b.status !== "active").length, color: "#ef4444" },
  ];

  const FormModal = ({ title, onSave, onClose }: { title: string; onSave: () => void; onClose: () => void }) => (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 border border-slate-700 rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-slate-700 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">{title}</h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Bus Number */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-300 mb-2">Bus Number *</label>
            <input className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="e.g. BUS-009" value={formData.busNumber} onChange={(e) => setFormData((f) => ({ ...f, busNumber: e.target.value }))} />
          </div>
          {/* Route */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-300 mb-2">Route *</label>
            <select className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500" value={formData.routeId} onChange={(e) => handleRouteSelect(e.target.value)}>
              <option value="">Select a route</option>
              {routes.map((r) => <option key={r._id} value={r._id}>{r.routeName}</option>)}
            </select>
          </div>
          {/* Next Stop */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Next Stop *</label>
            <input className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="e.g. Library Junction" value={formData.nextStop} onChange={(e) => setFormData((f) => ({ ...f, nextStop: e.target.value }))} />
          </div>
          {/* Estimated Time */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Estimated Arrival *</label>
            <input className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="e.g. 5 min" value={formData.estimatedTime} onChange={(e) => setFormData((f) => ({ ...f, estimatedTime: e.target.value }))} />
          </div>
          {/* Capacity */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Capacity (seats)</label>
            <input type="number" className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500" value={formData.capacity} onChange={(e) => setFormData((f) => ({ ...f, capacity: parseInt(e.target.value) || 50 }))} />
          </div>
          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Status</label>
            <select className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500" value={formData.status} onChange={(e) => setFormData((f) => ({ ...f, status: e.target.value as any }))}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="maintenance">Maintenance</option>
            </select>
          </div>
        </div>
        <div className="p-6 border-t border-slate-700 flex justify-end gap-4">
          <button onClick={onClose} className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700">Cancel</button>
          <button onClick={onSave} disabled={submitting} className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-60 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />{submitting ? "Saving…" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 max-w-full overflow-x-hidden">
      {/* Header */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Bus Fleet Management</h1>
            <p className="text-slate-400">Live data from MongoDB — changes update the student dashboard instantly</p>
          </div>
          <div className="flex gap-3">
            <button onClick={fetchBuses} className="px-3 py-2 bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 flex items-center gap-2 text-sm">
              <RefreshCw className="w-4 h-4" /> Refresh
            </button>
            <button onClick={() => { resetForm(); setShowAddModal(true); }} className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center gap-2">
              <Plus className="w-4 h-4" /> Add Bus
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {stats.map((s, i) => (
          <div key={i} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${s.color}20` }}>
                <Bus className="w-6 h-6" style={{ color: s.color }} />
              </div>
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
          <input type="text" placeholder="Search bus, route, stop..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500" />
        </div>
        <div className="flex items-center gap-3">
          <Filter className="w-4 h-4 text-slate-400" />
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500">
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="maintenance">Maintenance</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden">
        {loading ? (
          <div className="text-center py-12 text-slate-400">Loading buses from database…</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12 text-slate-500">No buses found. Add one or hit the seed endpoint.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  {["Bus", "Route", "Next Stop", "ETA", "Capacity", "Status", "Actions"].map((h) => (
                    <th key={h} className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/50">
                {filtered.map((bus) => (
                  <tr key={bus._id} className="hover:bg-slate-700/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center"><Bus className="w-4 h-4 text-purple-400" /></div>
                        <span className="font-medium text-white">{bus.busNumber}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-white whitespace-nowrap">
                      <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-slate-400" />{bus.routeName}</div>
                    </td>
                    <td className="px-6 py-4 text-white whitespace-nowrap">{bus.nextStop}</td>
                    <td className="px-6 py-4 text-white whitespace-nowrap">{bus.estimatedTime}</td>
                    <td className="px-6 py-4 text-white whitespace-nowrap">{bus.capacity} seats</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border rounded-full ${STATUS_BADGE[bus.status] ?? ""}`}>
                        {STATUS_ICON[bus.status]} {bus.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <button onClick={() => openEdit(bus)} className="p-2 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded-lg transition-colors" title="Edit"><Edit2 className="w-4 h-4" /></button>
                        <button onClick={() => handleDeleteBus(bus._id, bus.busNumber)} className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors" title="Delete"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showAddModal && <FormModal title="Add New Bus" onSave={handleAddBus} onClose={() => { setShowAddModal(false); resetForm(); }} />}
      {showEditModal && selectedBus && <FormModal title={`Edit Bus — ${selectedBus.busNumber}`} onSave={handleEditBus} onClose={() => { setShowEditModal(false); setSelectedBus(null); resetForm(); }} />}
    </div>
  );
}
