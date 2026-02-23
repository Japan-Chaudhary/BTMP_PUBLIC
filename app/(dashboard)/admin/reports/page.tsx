"use client";

import { useState, useEffect, useCallback } from "react";
import {
    BarChart3,
    Users,
    Bus,
    MapPin,
    Calendar,
    IndianRupee,
    Ticket,
    RefreshCcw,
    TrendingUp,
    Activity,
} from "lucide-react";

interface ReportData {
    overview: {
        totalStudents: number;
        totalBuses: number;
        activeBuses: number;
        inactiveBuses: number;
        totalRoutes: number;
        activeRoutes: number;
        totalSchedules: number;
        totalBusPasses: number;
    };
    schedulesByStatus: Record<string, number>;
    passStatusCounts: Record<string, number>;
    revenue: {
        total: number;
        completedPayments: number;
        byMethod: { _id: string; total: number; count: number }[];
        monthly: { _id: { year: number; month: number }; total: number; count: number }[];
    };
}

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function fmtCurrency(amount: number) {
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
    if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)}K`;
    return `₹${amount}`;
}

function BarRow({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
    const pct = max > 0 ? Math.round((value / max) * 100) : 0;
    return (
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.75rem" }}>
            <div style={{ minWidth: "110px", color: "#94a3b8", fontSize: "0.82rem", flexShrink: 0 }}>{label}</div>
            <div style={{ flex: 1, background: "#0f172a", borderRadius: "99px", height: "8px", overflow: "hidden" }}>
                <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: "99px", transition: "width 0.6s ease" }} />
            </div>
            <div style={{ minWidth: "40px", textAlign: "right", color: "#f1f5f9", fontSize: "0.82rem", fontWeight: 600 }}>{value}</div>
        </div>
    );
}

export default function ReportsPage() {
    const [data, setData] = useState<ReportData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchReports = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch("/api/reports");
            const json = await res.json();
            if (json.success) setData(json.data);
            else setError("Failed to load report data.");
        } catch {
            setError("Network error loading reports.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetchReports(); }, [fetchReports]);

    if (loading) {
        return (
            <div style={{ textAlign: "center", padding: "4rem", color: "#94a3b8" }}>
                <Activity className="w-8 h-8" style={{ margin: "0 auto 1rem", opacity: 0.5 }} />
                <p>Aggregating report data…</p>
            </div>
        );
    }

    if (error || !data) {
        return (
            <div style={{ textAlign: "center", padding: "4rem", color: "#ef4444" }}>
                <p>{error ?? "Unknown error"}</p>
                <button className="btn-primary" onClick={fetchReports} style={{ marginTop: "1rem" }}>Retry</button>
            </div>
        );
    }

    const { overview, schedulesByStatus, passStatusCounts, revenue } = data;

    const overviewCards = [
        { label: "Total Students", value: overview.totalStudents, icon: <Users className="w-5 h-5" />, color: "#6366f1" },
        { label: "Buses", value: `${overview.activeBuses} / ${overview.totalBuses}`, icon: <Bus className="w-5 h-5" />, color: "#10b981", sub: `${overview.inactiveBuses} inactive` },
        { label: "Active Routes", value: overview.activeRoutes, icon: <MapPin className="w-5 h-5" />, color: "#f59e0b", sub: `${overview.totalRoutes} total` },
        { label: "Active Schedules", value: overview.totalSchedules, icon: <Calendar className="w-5 h-5" />, color: "#06b6d4" },
        { label: "Bus Passes Issued", value: overview.totalBusPasses, icon: <Ticket className="w-5 h-5" />, color: "#a855f7" },
        { label: "Total Revenue", value: fmtCurrency(revenue.total), icon: <IndianRupee className="w-5 h-5" />, color: "#ec4899", sub: `${revenue.completedPayments} payments` },
    ];

    const totalSched = Object.values(schedulesByStatus).reduce((a, b) => a + b, 0) || 1;
    const totalPasses = Object.values(passStatusCounts).reduce((a, b) => a + b, 0) || 1;
    const maxMethodTotal = Math.max(...revenue.byMethod.map((m) => m.total), 1);
    const maxMonthly = Math.max(...revenue.monthly.map((m) => m.total), 1);

    const SCHED_COLORS: Record<string, string> = { "on time": "#10b981", delayed: "#f59e0b", cancelled: "#ef4444" };
    const PASS_COLORS: Record<string, string> = { active: "#10b981", expired: "#ef4444", suspended: "#f59e0b" };

    return (
        <div className="dashboard-view">
            {/* Header */}
            <div className="page-header">
                <div>
                    <h1 className="page-title">Reports & Analytics</h1>
                    <p className="page-subtitle">Live aggregated data from all collections</p>
                </div>
                <div className="header-actions">
                    <button className="btn-outline" onClick={fetchReports} style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1rem" }}>
                        <RefreshCcw className="w-4 h-4" /> Refresh
                    </button>
                </div>
            </div>

            {/* Overview Cards */}
            <div className="stats-grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", marginBottom: "1.5rem" }}>
                {overviewCards.map((card, i) => (
                    <div key={i} className="stat-card" style={{ borderTop: `3px solid ${card.color}` }}>
                        <div className="stat-header">
                            <div className="stat-icon" style={{ background: `${card.color}20`, color: card.color }}>{card.icon}</div>
                            <TrendingUp className="w-4 h-4" style={{ color: "#334155" }} />
                        </div>
                        <div className="stat-value" style={{ fontSize: "1.5rem" }}>{card.value}</div>
                        <div className="stat-label">{card.label}</div>
                        {card.sub && <div style={{ fontSize: "0.72rem", color: "#64748b", marginTop: "0.2rem" }}>{card.sub}</div>}
                    </div>
                ))}
            </div>

            {/* Two-column grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem", marginBottom: "1.5rem" }}>
                {/* Schedules by Status */}
                <div className="card">
                    <div className="card-header" style={{ marginBottom: "1.25rem" }}>
                        <h3 className="card-title" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <Calendar className="w-4 h-4" style={{ color: "#6366f1" }} /> Schedules by Status
                        </h3>
                        <span style={{ fontSize: "0.75rem", color: "#64748b" }}>{totalSched} total</span>
                    </div>
                    {Object.entries(schedulesByStatus).length === 0 ? (
                        <p style={{ color: "#475569", fontSize: "0.85rem" }}>No schedule data yet.</p>
                    ) : (
                        Object.entries(schedulesByStatus).map(([status, count]) => (
                            <BarRow key={status} label={status} value={count} max={totalSched} color={SCHED_COLORS[status] ?? "#6366f1"} />
                        ))
                    )}
                </div>

                {/* Bus Passes by Status */}
                <div className="card">
                    <div className="card-header" style={{ marginBottom: "1.25rem" }}>
                        <h3 className="card-title" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <Ticket className="w-4 h-4" style={{ color: "#a855f7" }} /> Bus Passes by Status
                        </h3>
                        <span style={{ fontSize: "0.75rem", color: "#64748b" }}>{totalPasses} total</span>
                    </div>
                    {Object.entries(passStatusCounts).length === 0 ? (
                        <p style={{ color: "#475569", fontSize: "0.85rem" }}>No pass data yet.</p>
                    ) : (
                        Object.entries(passStatusCounts).map(([status, count]) => (
                            <BarRow key={status} label={status} value={count} max={totalPasses} color={PASS_COLORS[status] ?? "#a855f7"} />
                        ))
                    )}
                </div>

                {/* Revenue by Payment Method */}
                <div className="card">
                    <div className="card-header" style={{ marginBottom: "1.25rem" }}>
                        <h3 className="card-title" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <IndianRupee className="w-4 h-4" style={{ color: "#ec4899" }} /> Revenue by Method
                        </h3>
                    </div>
                    {revenue.byMethod.length === 0 ? (
                        <p style={{ color: "#475569", fontSize: "0.85rem" }}>No payment data yet.</p>
                    ) : (
                        revenue.byMethod.map((m) => (
                            <BarRow
                                key={m._id}
                                label={m._id.charAt(0).toUpperCase() + m._id.slice(1)}
                                value={m.total}
                                max={maxMethodTotal}
                                color="#ec4899"
                            />
                        ))
                    )}
                </div>

                {/* Monthly Revenue Trend */}
                <div className="card">
                    <div className="card-header" style={{ marginBottom: "1.25rem" }}>
                        <h3 className="card-title" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <BarChart3 className="w-4 h-4" style={{ color: "#10b981" }} /> Monthly Revenue (Last 6)
                        </h3>
                    </div>
                    {revenue.monthly.length === 0 ? (
                        <p style={{ color: "#475569", fontSize: "0.85rem" }}>No revenue data yet.</p>
                    ) : (
                        <div style={{ display: "flex", alignItems: "flex-end", gap: "0.5rem", height: "120px" }}>
                            {revenue.monthly.map((m, i) => {
                                const pct = (m.total / maxMonthly) * 100;
                                return (
                                    <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: "100%" }}>
                                        <div style={{ fontSize: "0.65rem", color: "#64748b", marginBottom: "0.3rem", fontWeight: 600 }}>{fmtCurrency(m.total)}</div>
                                        <div style={{ width: "100%", height: `${pct}%`, background: "linear-gradient(180deg,#10b981,#059669)", borderRadius: "4px 4px 0 0", minHeight: "4px", transition: "height 0.5s ease" }} />
                                        <div style={{ fontSize: "0.65rem", color: "#64748b", marginTop: "0.4rem" }}>{MONTH_NAMES[m._id.month - 1]}</div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
