"use client";

import { useState, useEffect, useCallback } from "react";
import {
  QrCode,
  Plus,
  Trash2,
  Download,
  RefreshCw,
  CheckCircle2,
  X,
  MapPin,
  Loader2,
} from "lucide-react";

interface QRCodeData {
  _id: string;
  routeId: string;
  routeName: string;
  routeNumber: string;
  qrImageDataUrl: string;
  isActive: boolean;
  createdAt: string;
}

interface RouteData {
  _id: string;
  routeName: string;
  routeNumber: string;
  isActive: boolean;
}

export default function QRCodesPage() {
  const [qrCodes, setQrCodes] = useState<QRCodeData[]>([]);
  const [routes, setRoutes] = useState<RouteData[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [selectedRouteId, setSelectedRouteId] = useState("");

  const fetchQRCodes = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/qr-codes");
      const json = await res.json();
      if (json.success) setQrCodes(json.data);
    } finally {
      setLoading(false);
    }
  }, []);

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
    fetchQRCodes();
    fetchRoutes();
  }, [fetchQRCodes, fetchRoutes]);

  const handleGenerate = async () => {
    if (!selectedRouteId) {
      alert("Please select a route first.");
      return;
    }
    setGenerating(true);
    try {
      const res = await fetch("/api/qr-codes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ routeId: selectedRouteId }),
      });
      const json = await res.json();
      if (json.success) {
        setShowGenerateModal(false);
        setSelectedRouteId("");
        fetchQRCodes();
      } else {
        alert(json.message || "Failed to generate QR code.");
      }
    } finally {
      setGenerating(false);
    }
  };

  const handleDelete = async (id: string, routeName: string) => {
    if (!confirm(`Delete QR code for "${routeName}"? This cannot be undone.`))
      return;
    try {
      const res = await fetch(`/api/qr-codes/${id}`, { method: "DELETE" });
      const json = await res.json();
      if (json.success) fetchQRCodes();
      else alert(json.message || "Failed to delete.");
    } catch {
      alert("Network error.");
    }
  };

  const handleDownload = (qr: QRCodeData) => {
    const link = document.createElement("a");
    link.href = qr.qrImageDataUrl;
    link.download = `QR_${qr.routeNumber}_${qr.routeName.replace(/\s+/g, "_")}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const stats = [
    {
      label: "Total QR Codes",
      value: qrCodes.length,
      color: "#6366f1",
    },
    {
      label: "Active",
      value: qrCodes.filter((q) => q.isActive).length,
      color: "#10b981",
    },
    {
      label: "Routes Covered",
      value: new Set(qrCodes.map((q) => q.routeId)).size,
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
              QR Code Management
            </h1>
            <p className="text-slate-400">
              Generate and manage QR codes for bus route attendance tracking
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={fetchQRCodes}
              className="px-3 py-2 bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 flex items-center gap-2 text-sm"
            >
              <RefreshCw className="w-4 h-4" /> Refresh
            </button>
            <button
              onClick={() => {
                setSelectedRouteId("");
                setShowGenerateModal(true);
              }}
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Generate QR Code
            </button>
          </div>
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
                <QrCode className="w-6 h-6" style={{ color: s.color }} />
              </div>
              <div className="text-xs text-slate-400 font-medium">
                {s.label}
              </div>
            </div>
            <div className="text-2xl font-bold text-white">{s.value}</div>
          </div>
        ))}
      </div>

      {/* QR Codes Grid */}
      {loading ? (
        <div className="text-center py-12 text-slate-400">
          Loading QR codes…
        </div>
      ) : qrCodes.length === 0 ? (
        <div className="text-center py-12">
          <QrCode className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <p className="text-slate-500">
            No QR codes generated yet. Click &quot;Generate QR Code&quot; to
            create one for a route.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {qrCodes.map((qr) => (
            <div
              key={qr._id}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:shadow-lg hover:shadow-slate-900/20 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-purple-400" />
                  <span className="text-sm font-medium text-purple-400">
                    {qr.routeNumber}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border rounded-full bg-green-500/20 text-green-400 border-green-500/30">
                  <CheckCircle2 className="w-3 h-3" />
                  Active
                </span>
              </div>

              <h3 className="text-lg font-semibold text-white mb-3">
                {qr.routeName}
              </h3>

              {/* QR Image */}
              <div className="bg-white rounded-lg p-4 mb-4 flex items-center justify-center">
                <img
                  src={qr.qrImageDataUrl}
                  alt={`QR Code for ${qr.routeName}`}
                  className="w-48 h-48 object-contain"
                />
              </div>

              <div className="text-xs text-slate-400 mb-4">
                Generated: {formatDate(qr.createdAt)}
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={() => handleDownload(qr)}
                  className="px-3 py-1.5 bg-slate-700 text-slate-300 text-sm rounded-lg hover:bg-slate-600 flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" /> Download
                </button>
                <button
                  onClick={() => handleDelete(qr._id, qr.routeName)}
                  className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Generate Modal */}
      {showGenerateModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-xl max-w-md w-full">
            <div className="p-6 border-b border-slate-700 flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">
                Generate QR Code
              </h2>
              <button
                onClick={() => setShowGenerateModal(false)}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Select Route *
              </label>
              <select
                value={selectedRouteId}
                onChange={(e) => setSelectedRouteId(e.target.value)}
                className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">— Choose a route —</option>
                {routes.map((route) => (
                  <option key={route._id} value={route._id}>
                    {route.routeNumber} — {route.routeName}
                  </option>
                ))}
              </select>
              <p className="text-xs text-slate-500 mt-2">
                A unique QR code will be generated for this route. Students scan
                it to record their bus attendance.
              </p>
            </div>
            <div className="p-6 border-t border-slate-700 flex justify-end gap-4">
              <button
                onClick={() => setShowGenerateModal(false)}
                className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700"
              >
                Cancel
              </button>
              <button
                onClick={handleGenerate}
                disabled={generating || !selectedRouteId}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-60 flex items-center gap-2"
              >
                {generating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Generating…
                  </>
                ) : (
                  <>
                    <QrCode className="w-4 h-4" /> Generate
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
