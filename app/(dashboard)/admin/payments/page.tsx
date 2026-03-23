"use client";

import { useState, useEffect, useCallback } from "react";
import {
    CreditCard,
    IndianRupee,
    CheckCircle,
    Clock,
    AlertCircle,
    RefreshCcw,
    Plus,
    TrendingUp,
    User,
} from "lucide-react";

interface Payment {
    _id: string;
    studentId: { firstName?: string; lastName?: string; enrollmentNumber?: string } | null;
    amount: number;
    currency: string;
    paymentMethod: string;
    status: "pending" | "completed" | "failed" | "refunded";
    receiptNumber: string;
    description?: string;
    paidAt?: string;
    createdAt: string;
}

interface Stats {
    totalRevenue: number;
    byStatus: Record<string, number>;
}

const METHOD_LABEL: Record<string, string> = {
    cash: "Cash",
    upi: "UPI",
    card: "Card",
    online: "Online",
};

const STATUS_STYLES: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
    completed: { bg: "#10b98115", text: "#10b981", icon: <CheckCircle className="w-3.5 h-3.5" /> },
    pending: { bg: "#f59e0b15", text: "#f59e0b", icon: <Clock className="w-3.5 h-3.5" /> },
    failed: { bg: "#ef444415", text: "#ef4444", icon: <AlertCircle className="w-3.5 h-3.5" /> },
    refunded: { bg: "#6366f115", text: "#6366f1", icon: <RefreshCcw className="w-3.5 h-3.5" /> },
};

function fmtCurrency(amount: number) {
    return `₹${amount.toLocaleString("en-IN")}`;
}

function fmtDate(iso: string) {
    return new Date(iso).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", day: "2-digit", month: "short", year: "numeric" });
}

export default function PaymentsPage() {
    const [payments, setPayments] = useState<Payment[]>([]);
    const [stats, setStats] = useState<Stats>({ totalRevenue: 0, byStatus: {} });
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [students, setStudents] = useState<{ _id: string; firstName: string; lastName: string; enrollmentNumber: string }[]>([]);

    const loadStudents = useCallback(async () => {
        if (students.length > 0) return; // already loaded
        try {
            const res = await fetch("/api/passengers");
            const json = await res.json();
            if (json.success) setStudents(json.data);
        } catch { /* silently fail */ }
    }, [students.length]);

    const openModal = () => {
        setShowModal(true);
        loadStudents();
    };

    const [form, setForm] = useState({
        studentId: "",
        amount: "",
        paymentMethod: "upi",
        status: "completed",
        description: "",
    });

    const fetchPayments = useCallback(async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/payments?limit=50");
            const json = await res.json();
            if (json.success) {
                setPayments(json.data);
                setStats(json.stats);
            }
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetchPayments(); }, [fetchPayments]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const res = await fetch("/api/payments", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...form, amount: Number(form.amount) }),
            });
            const json = await res.json();
            if (json.success) {
                setShowModal(false);
                setForm({ studentId: "", amount: "", paymentMethod: "upi", status: "completed", description: "" });
                fetchPayments();
            } else {
                alert(json.message || "Failed to create payment.");
            }
        } finally {
            setSubmitting(false);
        }
    };

    const summaryCards = [
        {
            label: "Total Revenue",
            value: fmtCurrency(stats.totalRevenue),
            icon: <TrendingUp className="w-5 h-5" />,
            color: "#10b981",
            sub: `${stats.byStatus?.completed ?? 0} completed payments`,
        },
        {
            label: "Completed",
            value: stats.byStatus?.completed?.toString() ?? "0",
            icon: <CheckCircle className="w-5 h-5" />,
            color: "#10b981",
            sub: "Payments received",
        },
        {
            label: "Pending",
            value: stats.byStatus?.pending?.toString() ?? "0",
            icon: <Clock className="w-5 h-5" />,
            color: "#f59e0b",
            sub: "Awaiting confirmation",
        },
        {
            label: "Failed / Refunded",
            value: ((stats.byStatus?.failed ?? 0) + (stats.byStatus?.refunded ?? 0)).toString(),
            icon: <AlertCircle className="w-5 h-5" />,
            color: "#ef4444",
            sub: "Requires attention",
        },
    ];

    return (
        <div className="dashboard-view">
            {/* Header */}
            <div className="page-header">
                <div>
                    <h1 className="page-title">Payment Management</h1>
                    <p className="page-subtitle">{payments.length} transaction{payments.length !== 1 ? "s" : ""} recorded</p>
                </div>
                <div className="header-actions">
                    <button
                        className="btn-primary"
                        onClick={openModal}
                        style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
                    >
                        <Plus className="w-4 h-4" /> Record Payment
                    </button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="stats-grid" style={{ marginBottom: "1.5rem" }}>
                {summaryCards.map((card, i) => (
                    <div key={i} className="stat-card" style={{ borderLeft: `3px solid ${card.color}` }}>
                        <div className="stat-header">
                            <div className="stat-icon" style={{ background: `${card.color}20`, color: card.color }}>
                                {card.icon}
                            </div>
                            <IndianRupee className="w-4 h-4" style={{ color: "#334155" }} />
                        </div>
                        <div className="stat-value" style={{ fontSize: "1.6rem" }}>{card.value}</div>
                        <div className="stat-label">{card.label}</div>
                        <div style={{ fontSize: "0.72rem", color: "#64748b", marginTop: "0.25rem" }}>{card.sub}</div>
                    </div>
                ))}
            </div>

            {/* Transactions Table */}
            <div className="card" style={{ padding: 0 }}>
                <div style={{ padding: "1.25rem 1.5rem", borderBottom: "1px solid #0f172a", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h3 className="card-title" style={{ margin: 0 }}>Recent Transactions</h3>
                    <button className="text-btn" onClick={fetchPayments} style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.8rem" }}>
                        <RefreshCcw className="w-3.5 h-3.5" /> Refresh
                    </button>
                </div>

                {loading ? (
                    <div style={{ textAlign: "center", padding: "3rem", color: "#94a3b8" }}>Loading payments…</div>
                ) : payments.length === 0 ? (
                    <div style={{ textAlign: "center", padding: "3rem", color: "#475569" }}>
                        <CreditCard className="w-10 h-10" style={{ margin: "0 auto 0.75rem", opacity: 0.3 }} />
                        <p>No payment records yet. Click "Record Payment" to add one.</p>
                    </div>
                ) : (
                    <div style={{ overflowX: "auto" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse" }}>
                            <thead>
                                <tr style={{ borderBottom: "1px solid #0f172a" }}>
                                    {["Receipt #", "Student", "Amount", "Method", "Status", "Date"].map((h) => (
                                        <th key={h} style={{ padding: "0.8rem 1.25rem", textAlign: "left", fontSize: "0.7rem", fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em", whiteSpace: "nowrap" }}>
                                            {h}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {payments.map((p) => {
                                    const ss = STATUS_STYLES[p.status] ?? STATUS_STYLES.pending;
                                    const studentName = p.studentId
                                        ? `${p.studentId.firstName ?? ""} ${p.studentId.lastName ?? ""}`.trim()
                                        : "Unknown";
                                    return (
                                        <tr key={p._id} style={{ borderBottom: "1px solid #0a0f1e" }}>
                                            <td style={{ padding: "0.9rem 1.25rem", color: "#a5b4fc", fontFamily: "monospace", fontSize: "0.8rem", whiteSpace: "nowrap" }}>
                                                {p.receiptNumber}
                                            </td>
                                            <td style={{ padding: "0.9rem 1.25rem" }}>
                                                <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
                                                    <div style={{ width: "30px", height: "30px", borderRadius: "50%", background: "#1e293b", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                                        <User className="w-4 h-4" style={{ color: "#94a3b8" }} />
                                                    </div>
                                                    <div>
                                                        <div style={{ color: "#f1f5f9", fontSize: "0.85rem", fontWeight: 500 }}>{studentName || "—"}</div>
                                                        {p.studentId?.enrollmentNumber && (
                                                            <div style={{ color: "#64748b", fontSize: "0.72rem" }}>{p.studentId.enrollmentNumber}</div>
                                                        )}
                                                    </div>
                                                </div>
                                            </td>
                                            <td style={{ padding: "0.9rem 1.25rem", color: "#f1f5f9", fontWeight: 600, whiteSpace: "nowrap" }}>
                                                {fmtCurrency(p.amount)}
                                            </td>
                                            <td style={{ padding: "0.9rem 1.25rem" }}>
                                                <span style={{ background: "#1e293b", color: "#94a3b8", padding: "0.2rem 0.55rem", borderRadius: "6px", fontSize: "0.77rem" }}>
                                                    {METHOD_LABEL[p.paymentMethod] ?? p.paymentMethod}
                                                </span>
                                            </td>
                                            <td style={{ padding: "0.9rem 1.25rem" }}>
                                                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", background: ss.bg, color: ss.text, padding: "0.25rem 0.625rem", borderRadius: "99px", fontSize: "0.75rem", fontWeight: 500 }}>
                                                    {ss.icon} {p.status}
                                                </span>
                                            </td>
                                            <td style={{ padding: "0.9rem 1.25rem", color: "#64748b", fontSize: "0.8rem", whiteSpace: "nowrap" }}>
                                                {fmtDate(p.paidAt ?? p.createdAt)}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Add Payment Modal */}
            {showModal && (
                <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
                    <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: "1rem", padding: "2rem", width: "100%", maxWidth: "480px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
                            <h2 style={{ color: "#f1f5f9", fontSize: "1.1rem", fontWeight: 600 }}>Record Payment</h2>
                            <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", color: "#94a3b8", cursor: "pointer", fontSize: "1.5rem" }}>✕</button>
                        </div>
                        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                            {/* Student dropdown */}
                            <div>
                                <label style={{ display: "block", color: "#94a3b8", fontSize: "0.8rem", marginBottom: "0.4rem", fontWeight: 500 }}>Student *</label>
                                <select
                                    required
                                    value={form.studentId}
                                    onChange={(e) => setForm((f) => ({ ...f, studentId: e.target.value }))}
                                    style={{ width: "100%", padding: "0.6rem 0.875rem", background: "#1e293b", border: "1px solid #334155", borderRadius: "0.6rem", color: form.studentId ? "#f1f5f9" : "#64748b", fontSize: "0.875rem" }}
                                >
                                    <option value="">Select a student…</option>
                                    {students.map((s) => (
                                        <option key={s._id} value={s._id}>
                                            {s.firstName} {s.lastName} ({s.enrollmentNumber})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {[
                                { label: "Amount (₹) *", key: "amount", type: "number", placeholder: "e.g. 1200" },
                                { label: "Description", key: "description", type: "text", placeholder: "e.g. Semester bus pass payment" },
                            ].map(({ label, key, type, placeholder }) => (
                                <div key={key}>
                                    <label style={{ display: "block", color: "#94a3b8", fontSize: "0.8rem", marginBottom: "0.4rem", fontWeight: 500 }}>{label}</label>
                                    <input
                                        type={type}
                                        required={label.includes("*")}
                                        placeholder={placeholder}
                                        value={form[key as keyof typeof form]}
                                        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                                        style={{ width: "100%", padding: "0.6rem 0.875rem", background: "#1e293b", border: "1px solid #334155", borderRadius: "0.6rem", color: "#f1f5f9", fontSize: "0.875rem" }}
                                    />
                                </div>
                            ))}

                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                                {[
                                    { label: "Payment Method", key: "paymentMethod", options: ["cash", "upi", "card", "online"] },
                                    { label: "Status", key: "status", options: ["pending", "completed", "failed", "refunded"] },
                                ].map(({ label, key, options }) => (
                                    <div key={key}>
                                        <label style={{ display: "block", color: "#94a3b8", fontSize: "0.8rem", marginBottom: "0.4rem", fontWeight: 500 }}>{label}</label>
                                        <select
                                            value={form[key as keyof typeof form]}
                                            onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                                            style={{ width: "100%", padding: "0.6rem 0.875rem", background: "#1e293b", border: "1px solid #334155", borderRadius: "0.6rem", color: "#f1f5f9", fontSize: "0.875rem" }}
                                        >
                                            {options.map((o) => <option key={o} value={o}>{o.charAt(0).toUpperCase() + o.slice(1)}</option>)}
                                        </select>
                                    </div>
                                ))}
                            </div>

                            <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}>
                                <button type="button" onClick={() => setShowModal(false)} style={{ flex: 1, padding: "0.7rem", background: "#1e293b", border: "1px solid #334155", borderRadius: "0.6rem", color: "#94a3b8", cursor: "pointer", fontWeight: 500 }}>
                                    Cancel
                                </button>
                                <button type="submit" disabled={submitting} style={{ flex: 1, padding: "0.7rem", background: "linear-gradient(135deg,#10b981,#059669)", border: "none", borderRadius: "0.6rem", color: "#fff", cursor: submitting ? "not-allowed" : "pointer", fontWeight: 600, opacity: submitting ? 0.7 : 1 }}>
                                    {submitting ? "Saving..." : "Save Payment"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
