"use client";

import { useState, useEffect, useCallback } from "react";
import {
    Calendar,
    Plus,
    Clock,
    CheckCircle,
    AlertCircle,
    XCircle,
    RefreshCw,
    Edit2,
    Trash2,
    X,
} from "lucide-react";

interface Schedule {
    _id: string;
    routeName: string;
    busId: { busNumber?: string } | string;
    departureTime: string;
    arrivalTime: string;
    stopsDescription: string;
    status: "on time" | "delayed" | "cancelled";
    dayOfWeek: string[];
    isActive: boolean;
}

interface Route {
    _id: string;
    routeName: string;
    routeNumber: string;
}

interface Bus {
    _id: string;
    busNumber: string;
}

const STATUS_STYLES: Record<string, string> = {
    "on time": "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25",
    delayed: "bg-yellow-500/15 text-yellow-400 border border-yellow-500/25",
    cancelled: "bg-red-500/15 text-red-400 border border-red-500/25",
};

const STATUS_ICON: Record<string, React.ReactNode> = {
    "on time": <CheckCircle className="w-3.5 h-3.5" />,
    delayed: <AlertCircle className="w-3.5 h-3.5" />,
    cancelled: <XCircle className="w-3.5 h-3.5" />,
};

function fmtTime(iso: string) {
    return new Date(iso).toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    });
}

export default function SchedulesPage() {
    const [schedules, setSchedules] = useState<Schedule[]>([]);
    const [routes, setRoutes] = useState<Route[]>([]);
    const [buses, setBuses] = useState<Bus[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [editingSchedule, setEditingSchedule] = useState<Schedule | null>(null);

    const [form, setForm] = useState({
        routeId: "",
        routeName: "",
        busId: "",
        departureTime: "",
        arrivalTime: "",
        stopsDescription: "",
        status: "on time",
        dayOfWeek: [] as string[],
    });

    const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

    const fetchData = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const [schedRes, routeRes, busRes] = await Promise.all([
                fetch("/api/schedules?limit=100"),
                fetch("/api/routes"),
                fetch("/api/buses"),
            ]);
            const [schedJson, routeJson, busJson] = await Promise.all([
                schedRes.json(),
                routeRes.json(),
                busRes.json(),
            ]);
            if (schedJson.success) setSchedules(schedJson.data);
            if (routeJson.success) setRoutes(routeJson.data);
            if (busJson.success) setBuses(busJson.data);
        } catch {
            setError("Failed to load schedules.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const handleRouteChange = (routeId: string) => {
        const route = routes.find((r) => r._id === routeId);
        setForm((f) => ({ ...f, routeId, routeName: route?.routeName ?? "" }));
    };

    const toggleDay = (day: string) => {
        setForm((f) => ({
            ...f,
            dayOfWeek: f.dayOfWeek.includes(day)
                ? f.dayOfWeek.filter((d) => d !== day)
                : [...f.dayOfWeek, day],
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        const BLANK_FORM = {
            routeId: "", routeName: "", busId: "",
            departureTime: "", arrivalTime: "",
            stopsDescription: "", status: "on time", dayOfWeek: [] as string[],
        };
        try {
            const url = editingSchedule ? `/api/schedules/${editingSchedule._id}` : "/api/schedules";
            const method = editingSchedule ? "PUT" : "POST";
            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            const json = await res.json();
            if (json.success) {
                setShowModal(false);
                setEditingSchedule(null);
                setForm(BLANK_FORM);
                fetchData();
            } else {
                alert(json.message || "Failed to save schedule.");
            }
        } catch {
            alert("An error occurred.");
        } finally {
            setSubmitting(false);
        }
    };

    const handleDeleteSchedule = async (id: string) => {
        if (!confirm("Delete this schedule? This cannot be undone.")) return;
        try {
            const res = await fetch(`/api/schedules/${id}`, { method: "DELETE" });
            const json = await res.json();
            if (json.success) fetchData();
            else alert(json.message || "Failed to delete schedule.");
        } catch { alert("Network error."); }
    };

    const openEdit = (s: Schedule) => {
        setEditingSchedule(s);
        setForm({
            routeId: "",
            routeName: s.routeName,
            busId: (typeof s.busId === "object" ? "" : s.busId) || "",
            departureTime: s.departureTime,
            arrivalTime: s.arrivalTime,
            stopsDescription: s.stopsDescription,
            status: s.status,
            dayOfWeek: s.dayOfWeek ?? [],
        });
        setShowModal(true);
    };


    const grouped = schedules.reduce<Record<string, Schedule[]>>((acc, s) => {
        const key = s.routeName;
        if (!acc[key]) acc[key] = [];
        acc[key].push(s);
        return acc;
    }, {});

    return (
        <div className="dashboard-view">
            {/* Header */}
            <div className="page-header">
                <div>
                    <h1 className="page-title">Schedule Management</h1>
                    <p className="page-subtitle">
                        {schedules.length} schedule{schedules.length !== 1 ? "s" : ""} across{" "}
                        {Object.keys(grouped).length} routes
                    </p>
                </div>
                <div className="header-actions" style={{ display: "flex", gap: "0.75rem" }}>
                    <button
                        className="btn-outline"
                        onClick={fetchData}
                        style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1rem" }}
                    >
                        <RefreshCw className="w-4 h-4" /> Refresh
                    </button>
                    <button
                        className="btn-primary"
                        onClick={() => { setEditingSchedule(null); setForm({ routeId: "", routeName: "", busId: "", departureTime: "", arrivalTime: "", stopsDescription: "", status: "on time", dayOfWeek: [] }); setShowModal(true); }}
                        style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
                    >
                        <Plus className="w-4 h-4" /> Add Schedule
                    </button>
                </div>
            </div>

            {error && (
                <div style={{ padding: "1rem", backgroundColor: "#ef444420", border: "1px solid #ef4444", borderRadius: "0.75rem", color: "#ef4444", marginBottom: "1.5rem" }}>
                    {error}
                </div>
            )}

            {loading ? (
                <div style={{ textAlign: "center", padding: "4rem", color: "#94a3b8" }}>
                    <RefreshCw className="w-8 h-8" style={{ margin: "0 auto 1rem", animation: "spin 1s linear infinite" }} />
                    Loading schedules...
                </div>
            ) : schedules.length === 0 ? (
                <div className="card" style={{ textAlign: "center", padding: "4rem", color: "#94a3b8" }}>
                    <Calendar className="w-12 h-12" style={{ margin: "0 auto 1rem", opacity: 0.4 }} />
                    <p>No schedules found. Click "Add Schedule" to create one.</p>
                </div>
            ) : (
                Object.entries(grouped).map(([route, items]) => (
                    <div key={route} className="card" style={{ marginBottom: "1.5rem" }}>
                        <div className="card-header" style={{ marginBottom: "1rem" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                                <div style={{ width: "36px", height: "36px", borderRadius: "8px", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <Calendar className="w-5 h-5" style={{ color: "#fff" }} />
                                </div>
                                <h3 className="card-title">{route}</h3>
                            </div>
                            <span style={{ fontSize: "0.75rem", color: "#94a3b8", background: "#1e293b", padding: "0.25rem 0.625rem", borderRadius: "99px" }}>
                                {items.length} run{items.length !== 1 ? "s" : ""}
                            </span>
                        </div>

                        <div style={{ overflowX: "auto" }}>
                            <table style={{ width: "100%", borderCollapse: "collapse" }}>
                                <thead>
                                    <tr style={{ borderBottom: "1px solid #1e293b" }}>
                                        {["Departure", "Arrival", "Bus", "Stops", "Days", "Status", ""].map((h) => (
                                            <th key={h} style={{ padding: "0.75rem 1rem", textAlign: "left", fontSize: "0.7rem", fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em", whiteSpace: "nowrap" }}>
                                                {h}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {items.map((s) => {
                                        const busNum = typeof s.busId === "object" ? s.busId?.busNumber : undefined;
                                        return (
                                            <tr key={s._id} style={{ borderBottom: "1px solid #0f172a" }}>
                                                <td style={{ padding: "0.875rem 1rem", color: "#f1f5f9", fontWeight: 600, whiteSpace: "nowrap" }}>
                                                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                                        <Clock className="w-4 h-4" style={{ color: "#6366f1" }} />
                                                        {fmtTime(s.departureTime)}
                                                    </div>
                                                </td>
                                                <td style={{ padding: "0.875rem 1rem", color: "#94a3b8", whiteSpace: "nowrap" }}>{fmtTime(s.arrivalTime)}</td>
                                                <td style={{ padding: "0.875rem 1rem", color: "#94a3b8", whiteSpace: "nowrap" }}>
                                                    {busNum ? (
                                                        <span style={{ background: "#1e293b", color: "#a5b4fc", padding: "0.2rem 0.5rem", borderRadius: "6px", fontSize: "0.8rem", fontFamily: "monospace" }}>{busNum}</span>
                                                    ) : (
                                                        <span style={{ color: "#475569", fontSize: "0.8rem" }}>—</span>
                                                    )}
                                                </td>
                                                <td style={{ padding: "0.875rem 1rem", color: "#64748b", maxWidth: "220px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: "0.8rem" }}>
                                                    {s.stopsDescription}
                                                </td>
                                                <td style={{ padding: "0.875rem 1rem" }}>
                                                    <div style={{ display: "flex", gap: "0.25rem", flexWrap: "wrap" }}>
                                                        {(s.dayOfWeek ?? []).map((d) => (
                                                            <span key={d} style={{ fontSize: "0.65rem", background: "#1e293b", color: "#94a3b8", padding: "0.1rem 0.35rem", borderRadius: "4px" }}>
                                                                {d.slice(0, 3)}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </td>
                                                <td style={{ padding: "0.875rem 1rem" }}>
                                                    <span className={STATUS_STYLES[s.status] || ""} style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", padding: "0.25rem 0.625rem", borderRadius: "99px", fontSize: "0.75rem", fontWeight: 500 }}>
                                                        {STATUS_ICON[s.status]} {s.status}
                                                    </span>
                                                </td>
                                                <td style={{ padding: "0.875rem 1rem" }}>
                                                    <div style={{ display: "flex", gap: "0.4rem" }}>
                                                        <button
                                                            onClick={() => openEdit(s)}
                                                            style={{ padding: "0.35rem", borderRadius: "6px", background: "#1e293b", border: "none", cursor: "pointer", color: "#60a5fa" }}
                                                            title="Edit"
                                                        >
                                                            <Edit2 className="w-3.5 h-3.5" />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDeleteSchedule(s._id)}
                                                            style={{ padding: "0.35rem", borderRadius: "6px", background: "#1e293b", border: "none", cursor: "pointer", color: "#f87171" }}
                                                            title="Delete"
                                                        >
                                                            <Trash2 className="w-3.5 h-3.5" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ))
            )}

            {/* Add / Edit Schedule Modal */}
            {showModal && (
                <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
                    <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: "1rem", padding: "2rem", width: "100%", maxWidth: "560px", maxHeight: "90vh", overflowY: "auto" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
                            <h2 style={{ color: "#f1f5f9", fontSize: "1.1rem", fontWeight: 600 }}>{editingSchedule ? "Edit Schedule" : "Add New Schedule"}</h2>
                            <button onClick={() => { setShowModal(false); setEditingSchedule(null); }} style={{ background: "none", border: "none", color: "#94a3b8", cursor: "pointer", fontSize: "1.5rem" }}>✕</button>
                        </div>
                        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                            {/* Route */}
                            <div>
                                <label style={{ display: "block", color: "#94a3b8", fontSize: "0.8rem", marginBottom: "0.4rem", fontWeight: 500 }}>Route *</label>
                                <select
                                    required
                                    value={form.routeId}
                                    onChange={(e) => handleRouteChange(e.target.value)}
                                    style={{ width: "100%", padding: "0.6rem 0.875rem", background: "#1e293b", border: "1px solid #334155", borderRadius: "0.6rem", color: "#f1f5f9", fontSize: "0.875rem" }}
                                >
                                    <option value="">Select route</option>
                                    {routes.map((r) => (
                                        <option key={r._id} value={r._id}>{r.routeName}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Bus */}
                            <div>
                                <label style={{ display: "block", color: "#94a3b8", fontSize: "0.8rem", marginBottom: "0.4rem", fontWeight: 500 }}>Bus *</label>
                                <select
                                    required
                                    value={form.busId}
                                    onChange={(e) => setForm((f) => ({ ...f, busId: e.target.value }))}
                                    style={{ width: "100%", padding: "0.6rem 0.875rem", background: "#1e293b", border: "1px solid #334155", borderRadius: "0.6rem", color: "#f1f5f9", fontSize: "0.875rem" }}
                                >
                                    <option value="">Select bus</option>
                                    {buses.map((b) => (
                                        <option key={b._id} value={b._id}>{b.busNumber}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Times */}
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                                <div>
                                    <label style={{ display: "block", color: "#94a3b8", fontSize: "0.8rem", marginBottom: "0.4rem", fontWeight: 500 }}>Departure *</label>
                                    <input
                                        type="datetime-local"
                                        required
                                        value={form.departureTime}
                                        onChange={(e) => setForm((f) => ({ ...f, departureTime: e.target.value }))}
                                        style={{ width: "100%", padding: "0.6rem 0.875rem", background: "#1e293b", border: "1px solid #334155", borderRadius: "0.6rem", color: "#f1f5f9", fontSize: "0.875rem" }}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: "block", color: "#94a3b8", fontSize: "0.8rem", marginBottom: "0.4rem", fontWeight: 500 }}>Arrival *</label>
                                    <input
                                        type="datetime-local"
                                        required
                                        value={form.arrivalTime}
                                        onChange={(e) => setForm((f) => ({ ...f, arrivalTime: e.target.value }))}
                                        style={{ width: "100%", padding: "0.6rem 0.875rem", background: "#1e293b", border: "1px solid #334155", borderRadius: "0.6rem", color: "#f1f5f9", fontSize: "0.875rem" }}
                                    />
                                </div>
                            </div>

                            {/* Stops description */}
                            <div>
                                <label style={{ display: "block", color: "#94a3b8", fontSize: "0.8rem", marginBottom: "0.4rem", fontWeight: 500 }}>Stops Description *</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g. Main Gate → Library → City Centre"
                                    value={form.stopsDescription}
                                    onChange={(e) => setForm((f) => ({ ...f, stopsDescription: e.target.value }))}
                                    style={{ width: "100%", padding: "0.6rem 0.875rem", background: "#1e293b", border: "1px solid #334155", borderRadius: "0.6rem", color: "#f1f5f9", fontSize: "0.875rem" }}
                                />
                            </div>

                            {/* Status */}
                            <div>
                                <label style={{ display: "block", color: "#94a3b8", fontSize: "0.8rem", marginBottom: "0.4rem", fontWeight: 500 }}>Status</label>
                                <select
                                    value={form.status}
                                    onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
                                    style={{ width: "100%", padding: "0.6rem 0.875rem", background: "#1e293b", border: "1px solid #334155", borderRadius: "0.6rem", color: "#f1f5f9", fontSize: "0.875rem" }}
                                >
                                    <option value="on time">On Time</option>
                                    <option value="delayed">Delayed</option>
                                    <option value="cancelled">Cancelled</option>
                                </select>
                            </div>

                            {/* Days */}
                            <div>
                                <label style={{ display: "block", color: "#94a3b8", fontSize: "0.8rem", marginBottom: "0.6rem", fontWeight: 500 }}>Days of Operation</label>
                                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                                    {DAYS.map((day) => (
                                        <button
                                            key={day}
                                            type="button"
                                            onClick={() => toggleDay(day)}
                                            style={{ padding: "0.3rem 0.7rem", borderRadius: "6px", border: "1px solid", fontSize: "0.75rem", cursor: "pointer", transition: "all 0.15s", ...(form.dayOfWeek.includes(day) ? { background: "#6366f1", borderColor: "#6366f1", color: "#fff" } : { background: "#1e293b", borderColor: "#334155", color: "#94a3b8" }) }}
                                        >
                                            {day.slice(0, 3)}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Actions */}
                            <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}>
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    style={{ flex: 1, padding: "0.7rem", background: "#1e293b", border: "1px solid #334155", borderRadius: "0.6rem", color: "#94a3b8", cursor: "pointer", fontWeight: 500 }}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    style={{ flex: 1, padding: "0.7rem", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", border: "none", borderRadius: "0.6rem", color: "#fff", cursor: submitting ? "not-allowed" : "pointer", fontWeight: 600, opacity: submitting ? 0.7 : 1 }}
                                >
                                    {submitting ? "Saving..." : editingSchedule ? "Save Changes" : "Add Schedule"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
