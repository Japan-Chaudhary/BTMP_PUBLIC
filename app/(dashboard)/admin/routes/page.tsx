"use client";

import { useState, useEffect, useCallback } from "react";
import {
  MapPin,
  Plus,
  Search,
  Filter,
  Edit2,
  Trash2,
  X,
  CheckCircle2,
  Clock,
  Navigation,
  RefreshCw,
  Eye,
} from "lucide-react";

interface RouteData {
  _id: string;
  routeName: string;
  routeNumber: string;
  description: string;
  color: string;
  stops: string[];
  startTime: string;
  endTime: string;
  frequency: number;
  isActive: boolean;
}

const EMPTY_FORM = {
  routeNumber: "",
  routeName: "",
  description: "",
  color: "#6366f1",
  stops: "",         // comma-separated in form, split on save
  startTime: "07:00",
  endTime: "21:00",
  frequency: 30,
  isActive: true,
};

const STATUS_BADGE: Record<string, string> = {
  true: "bg-green-500/20 text-green-400 border-green-500/30",
  false: "bg-red-500/20 text-red-400 border-red-500/30",
};

export default function RoutesPage() {
  const [routes, setRoutes] = useState<RouteData[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterActive, setFilterActive] = useState("all");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState<RouteData | null>(null);
  const [formData, setFormData] = useState<typeof EMPTY_FORM>({ ...EMPTY_FORM });

  // ── Fetch ──────────────────────────────────────────────────────────────────
  const fetchRoutes = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/routes?limit=100");
      const json = await res.json();
      if (json.success) setRoutes(json.data);
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchRoutes(); }, [fetchRoutes]);

  // ── Helpers ────────────────────────────────────────────────────────────────
  const resetForm = () => setFormData({ ...EMPTY_FORM });

  const formToPayload = () => ({
    ...formData,
    stops: typeof formData.stops === "string"
      ? formData.stops.split(",").map((s) => s.trim()).filter(Boolean)
      : formData.stops,
    frequency: Number(formData.frequency),
  });

  // ── Add ────────────────────────────────────────────────────────────────────
  const handleAddRoute = async () => {
    if (!formData.routeNumber || !formData.routeName || !formData.description) {
      alert("Route number, name, and description are required."); return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/routes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formToPayload()),
      });
      const json = await res.json();
      if (json.success) { setShowAddModal(false); resetForm(); fetchRoutes(); }
      else alert(json.message || "Failed to add route.");
    } finally { setSubmitting(false); }
  };

  // ── Edit ───────────────────────────────────────────────────────────────────
  const openEdit = (route: RouteData) => {
    setSelectedRoute(route);
    setFormData({
      routeNumber: route.routeNumber,
      routeName: route.routeName,
      description: route.description,
      color: route.color,
      stops: Array.isArray(route.stops) ? route.stops.join(", ") : "",
      startTime: route.startTime,
      endTime: route.endTime,
      frequency: route.frequency,
      isActive: route.isActive,
    });
    setShowEditModal(true);
  };

  const handleEditRoute = async () => {
    if (!selectedRoute) return;
    setSubmitting(true);
    try {
      const res = await fetch(`/api/routes/${selectedRoute._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formToPayload()),
      });
      const json = await res.json();
      if (json.success) { setShowEditModal(false); setSelectedRoute(null); resetForm(); fetchRoutes(); }
      else alert(json.message || "Failed to update route.");
    } finally { setSubmitting(false); }
  };

  // ── Delete ─────────────────────────────────────────────────────────────────
  const handleDeleteRoute = async (id: string, name: string) => {
    if (!confirm(`Delete route "${name}"? This cannot be undone.`)) return;
    try {
      const res = await fetch(`/api/routes/${id}`, { method: "DELETE" });
      const json = await res.json();
      if (json.success) fetchRoutes();
      else alert(json.message || "Failed to delete route.");
    } catch { alert("Network error."); }
  };

  const filtered = routes.filter((r) => {
    const q = searchQuery.toLowerCase();
    const matchSearch = r.routeName.toLowerCase().includes(q) || r.routeNumber.toLowerCase().includes(q) || r.description.toLowerCase().includes(q);
    const matchFilter = filterActive === "all" || (filterActive === "active" ? r.isActive : !r.isActive);
    return matchSearch && matchFilter;
  });

  const stats = [
    { label: "Total Routes", value: routes.length, color: "#6366f1" },
    { label: "Active Routes", value: routes.filter((r) => r.isActive).length, color: "#10b981" },
    { label: "Total Stops", value: routes.reduce((sum, r) => sum + (r.stops?.length ?? 0), 0), color: "#f59e0b" },
  ];

  const FormFields = () => (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Route Number *</label>
        <input className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="e.g. R7" value={formData.routeNumber} onChange={(e) => setFormData((f) => ({ ...f, routeNumber: e.target.value }))} />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Route Name *</label>
        <input className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="e.g. Subway Express" value={formData.routeName} onChange={(e) => setFormData((f) => ({ ...f, routeName: e.target.value }))} />
      </div>
      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-slate-300 mb-2">Description *</label>
        <input className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="Short description of this route" value={formData.description} onChange={(e) => setFormData((f) => ({ ...f, description: e.target.value }))} />
      </div>
      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-slate-300 mb-2">Stops <span className="text-slate-500">(comma-separated)</span></label>
        <input className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="Stop A, Stop B, Stop C" value={formData.stops as string} onChange={(e) => setFormData((f) => ({ ...f, stops: e.target.value }))} />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Start Time</label>
        <input type="time" className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500" value={formData.startTime} onChange={(e) => setFormData((f) => ({ ...f, startTime: e.target.value }))} />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">End Time</label>
        <input type="time" className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500" value={formData.endTime} onChange={(e) => setFormData((f) => ({ ...f, endTime: e.target.value }))} />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Frequency (minutes)</label>
        <input type="number" className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500" value={formData.frequency} onChange={(e) => setFormData((f) => ({ ...f, frequency: parseInt(e.target.value) || 30 }))} />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Colour</label>
        <input type="color" className="w-full h-10 px-2 py-1 bg-slate-700/50 border border-slate-600 rounded-lg cursor-pointer" value={formData.color} onChange={(e) => setFormData((f) => ({ ...f, color: e.target.value }))} />
      </div>
      <div className="md:col-span-2 flex items-center gap-3">
        <input type="checkbox" id="isActive" checked={formData.isActive} onChange={(e) => setFormData((f) => ({ ...f, isActive: e.target.checked }))} className="w-4 h-4 accent-purple-500" />
        <label htmlFor="isActive" className="text-sm font-medium text-slate-300">Active (visible to students)</label>
      </div>
    </div>
  );

  const ModalWrapper = ({ title, onSave, onClose }: { title: string; onSave: () => void; onClose: () => void }) => (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 border border-slate-700 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-slate-700 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">{title}</h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg"><X className="w-5 h-5" /></button>
        </div>
        <FormFields />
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
            <h1 className="text-2xl font-bold text-white">Route Management</h1>
            <p className="text-slate-400">Live data from MongoDB — edits appear instantly on student dashboard</p>
          </div>
          <div className="flex gap-3">
            <button onClick={fetchRoutes} className="px-3 py-2 bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 flex items-center gap-2 text-sm">
              <RefreshCw className="w-4 h-4" /> Refresh
            </button>
            <button onClick={() => { resetForm(); setShowAddModal(true); }} className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center gap-2">
              <Plus className="w-4 h-4" /> Add Route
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
                <MapPin className="w-6 h-6" style={{ color: s.color }} />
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
          <input type="text" placeholder="Search by name, number..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500" />
        </div>
        <div className="flex items-center gap-3">
          <Filter className="w-4 h-4 text-slate-400" />
          <select value={filterActive} onChange={(e) => setFilterActive(e.target.value)} className="px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500">
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Routes Grid */}
      {loading ? (
        <div className="text-center py-12 text-slate-400">Loading routes from database…</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12 text-slate-500">No routes found. Add one or run the seed endpoint.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((route) => (
            <div key={route._id} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:shadow-lg hover:shadow-slate-900/20 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 px-3 py-1 rounded-lg" style={{ backgroundColor: `${route.color}20` }}>
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: route.color }} />
                  <span className="text-sm font-medium" style={{ color: route.color }}>{route.routeNumber}</span>
                </div>
                <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border rounded-full ${STATUS_BADGE[String(route.isActive)]}`}>
                  {route.isActive ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                  {route.isActive ? "Active" : "Inactive"}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-white mb-1">{route.routeName}</h3>
              <p className="text-sm text-slate-400 mb-4 line-clamp-2">{route.description}</p>

              <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                <div className="bg-slate-700/30 rounded-lg p-2">
                  <div className="text-xs text-slate-400">Stops</div>
                  <div className="text-sm font-semibold text-white">{route.stops?.length ?? 0}</div>
                </div>
                <div className="bg-slate-700/30 rounded-lg p-2">
                  <div className="text-xs text-slate-400">Every</div>
                  <div className="text-sm font-semibold text-white">{route.frequency}m</div>
                </div>
                <div className="bg-slate-700/30 rounded-lg p-2">
                  <div className="text-xs text-slate-400">Hours</div>
                  <div className="text-sm font-semibold text-white">{route.startTime}–{route.endTime.slice(0, 5)}</div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <button onClick={() => { setSelectedRoute(route); setShowDetailsModal(true); }} className="px-3 py-1 bg-slate-700 text-slate-300 text-sm rounded-lg hover:bg-slate-600 flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5" /> Details
                </button>
                <div className="flex items-center gap-2">
                  <button onClick={() => openEdit(route)} className="p-2 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded-lg" title="Edit"><Edit2 className="w-4 h-4" /></button>
                  <button onClick={() => handleDeleteRoute(route._id, route.routeName)} className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg" title="Delete"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Modal */}
      {showAddModal && <ModalWrapper title="Add New Route" onSave={handleAddRoute} onClose={() => { setShowAddModal(false); resetForm(); }} />}

      {/* Edit Modal */}
      {showEditModal && selectedRoute && <ModalWrapper title={`Edit Route — ${selectedRoute.routeNumber}`} onSave={handleEditRoute} onClose={() => { setShowEditModal(false); setSelectedRoute(null); resetForm(); }} />}

      {/* Details Modal */}
      {showDetailsModal && selectedRoute && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-700 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: selectedRoute.color }} />
                <h2 className="text-xl font-bold text-white">{selectedRoute.routeName}</h2>
              </div>
              <button onClick={() => setShowDetailsModal(false)} className="p-2 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-slate-300">{selectedRoute.description}</p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                {[
                  ["Route Number", selectedRoute.routeNumber],
                  ["Status", selectedRoute.isActive ? "Active" : "Inactive"],
                  ["Start Time", selectedRoute.startTime],
                  ["End Time", selectedRoute.endTime],
                  ["Frequency", `Every ${selectedRoute.frequency} min`],
                  ["Total Stops", selectedRoute.stops?.length ?? 0],
                ].map(([label, val]) => (
                  <div key={String(label)}>
                    <div className="text-xs text-slate-400 uppercase tracking-wide">{label}</div>
                    <div className="text-white font-medium mt-0.5">{val}</div>
                  </div>
                ))}
              </div>
              {selectedRoute.stops?.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium text-slate-400 mb-3 uppercase tracking-wide">Stops</h4>
                  <div className="space-y-2">
                    {selectedRoute.stops.map((stop, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-7 h-7 bg-purple-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-medium text-purple-400">{i + 1}</span>
                        </div>
                        <span className="text-sm text-white">{stop}</span>
                        {i === 0 && <span className="text-xs text-green-400">Start</span>}
                        {i === selectedRoute.stops.length - 1 && <span className="text-xs text-red-400">End</span>}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
