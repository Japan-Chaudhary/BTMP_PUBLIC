"use client";

import { useState } from "react";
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
} from "lucide-react";

interface RouteData {
  id: string;
  routeName: string;
  routeNumber: string;
  startPoint: string;
  endPoint: string;
  distance: number;
  duration: number;
  stops: number;
  status: "active" | "inactive" | "under-review";
  assignedBuses: number;
  stops_list?: string[];
}

export default function RoutesPage() {
  const [routes, setRoutes] = useState<RouteData[]>([
    {
      id: "1",
      routeName: "Deesa",
      routeNumber: "R-101",
      startPoint: "Raj Mandir",
      endPoint: "Ganpat University",
      distance: 85.5,
      duration: 180,
      stops: 7,
      status: "active",
      assignedBuses: 2,
      stops_list: [
        "Chadotar",
        "Aroma circle (Palanpur)",
        "Green Park",
        "kanodar",
        "chappi",
        "siddpur",
        "unjha",
      ],
    },
    {
      id: "2",
      routeName: "Palanpur",
      routeNumber: "R-102",
      startPoint: "meera gate",
      endPoint: "Ganpat University",
      distance: 72,
      duration: 120,
      stops: 6,
      status: "active",
      assignedBuses: 2,
      stops_list: [
        "Gathamann Darvaja",
        "Aroma circle (Palanpur)",
        "Green Park",
        "kanodar",
        "siddpur",
        "unjha",
      ],
    },
    {
      id: "3",
      routeName: "Meshana",
      routeNumber: "R-103",
      startPoint: "Modhera Road",
      endPoint: "Ganpat University",
      distance: 15,
      duration: 40,
      stops: 6,
      status: "inactive",
      assignedBuses: 2,
      stops_list: [
        "Modhera",
        "Wide Angle",
        "RTO",
        "Palavasna Circle",
        "Rampura chokdi",
        "Kherva",
      ],
    },
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState<RouteData | null>(null);
  const [formData, setFormData] = useState<Partial<RouteData>>({});

  const filteredRoutes = routes.filter((route) => {
    const matchesSearch =
      route.routeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      route.routeNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      route.startPoint.toLowerCase().includes(searchQuery.toLowerCase()) ||
      route.endPoint.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter =
      filterStatus === "all" || route.status === filterStatus;

    return matchesSearch && matchesFilter;
  });

  const handleAddRoute = () => {
    if (!formData.routeName || !formData.routeNumber) return;

    const newRoute: RouteData = {
      id: String(routes.length + 1),
      routeName: formData.routeName || "",
      routeNumber: formData.routeNumber || "",
      startPoint: formData.startPoint || "",
      endPoint: formData.endPoint || "",
      distance: formData.distance || 0,
      duration: formData.duration || 0,
      stops: formData.stops || 0,
      status: (formData.status as any) || "active",
      assignedBuses: formData.assignedBuses || 0,
      stops_list: formData.stops_list || [],
    };

    setRoutes([...routes, newRoute]);
    setShowAddModal(false);
    setFormData({});
  };

  const handleEditRoute = () => {
    if (!selectedRoute) return;

    setRoutes(
      routes.map((route) =>
        route.id === selectedRoute.id ? { ...route, ...formData } : route,
      ),
    );
    setShowEditModal(false);
    setSelectedRoute(null);
    setFormData({});
  };

  const handleDeleteRoute = (id: string) => {
    if (confirm("Are you sure you want to delete this route?")) {
      setRoutes(routes.filter((route) => route.id !== id));
    }
  };

  const openEditModal = (route: RouteData) => {
    setSelectedRoute(route);
    setFormData(route);
    setShowEditModal(true);
  };

  const openDetailsModal = (route: RouteData) => {
    setSelectedRoute(route);
    setShowDetailsModal(true);
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "inactive":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      case "under-review":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const stats = [
    { label: "Total Routes", value: routes.length, color: "#6366f1" },
    {
      label: "Active Routes",
      value: routes.filter((r) => r.status === "active").length,
      color: "#10b981",
    },
    {
      label: "Total Stops",
      value: routes.reduce((sum, r) => sum + r.stops, 0),
      color: "#f59e0b",
    },
  ];

  return (
    <div className="space-y-6 max-w-full overflow-x-hidden">
      {/* Page Header */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Route Management</h1>
            <p className="text-slate-400">Configure and monitor all bus routes</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-linear-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add New Route
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:shadow-lg hover:shadow-slate-900/20 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${stat.color}20` }}
              >
                <MapPin className="w-6 h-6" style={{ color: stat.color }} />
              </div>
              <div className="text-xs text-slate-400 font-medium">
                {stat.label}
              </div>
            </div>
            <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
            <div className="text-xs text-slate-400">Routes/Stops</div>
          </div>
        ))}
      </div>

      {/* Filters and Search */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by route name, number, or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center gap-3">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="under-review">Under Review</option>
            </select>
          </div>
        </div>
      </div>

      {/* Routes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRoutes.map((route) => (
          <div
            key={route.id}
            className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:shadow-lg hover:shadow-slate-900/20 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 px-3 py-1 bg-purple-500/20 rounded-lg">
                <Navigation className="w-4 h-4 text-purple-400" />
                <span className="text-sm font-medium text-purple-400">
                  {route.routeNumber}
                </span>
              </div>
              <span
                className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border rounded-full ${getStatusBadgeClass(
                  route.status
                )}`}
              >
                {route.status === "active" ? (
                  <CheckCircle2 className="w-3 h-3" />
                ) : (
                  <Clock className="w-3 h-3" />
                )}
                {route.status.replace("-", " ")}
              </span>
            </div>

            <h3 className="text-lg font-semibold text-white mb-3">{route.routeName}</h3>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-white">{route.startPoint}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-white">{route.endPoint}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <div className="text-xs text-slate-400">Distance</div>
                <div className="text-sm font-medium text-white">{route.distance} km</div>
              </div>
              <div>
                <div className="text-xs text-slate-400">Duration</div>
                <div className="text-sm font-medium text-white">{route.duration} min</div>
              </div>
              <div>
                <div className="text-xs text-slate-400">Stops</div>
                <div className="text-sm font-medium text-white">{route.stops}</div>
              </div>
              <div>
                <div className="text-xs text-slate-400">Buses</div>
                <div className="text-sm font-medium text-white">{route.assignedBuses}</div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <button
                onClick={() => openDetailsModal(route)}
                className="px-3 py-1 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors"
              >
                View Details
              </button>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => openEditModal(route)}
                  className="p-2 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded-lg transition-colors"
                  title="Edit"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteRoute(route.id)}
                  className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-700">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">Add New Route</h2>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Route Name *</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="e.g., Mehsana"
                    value={formData.routeName || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, routeName: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Route Number *</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="e.g., R-106"
                    value={formData.routeNumber || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, routeNumber: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Start Point</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Starting location"
                    value={formData.startPoint || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, startPoint: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">End Point</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Ending location"
                    value={formData.endPoint || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, endPoint: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Distance (km)</label>
                  <input
                    type="number"
                    step="0.1"
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="0.0"
                    value={formData.distance || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        distance: parseFloat(e.target.value),
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Duration (minutes)</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="0"
                    value={formData.duration || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        duration: parseInt(e.target.value),
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Number of Stops</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="0"
                    value={formData.stops || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        stops: parseInt(e.target.value),
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Status</label>
                  <select
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={formData.status || "active"}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        status: e.target.value as any,
                      })
                    }
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="under-review">Under Review</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Assigned Buses</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="0"
                    value={formData.assignedBuses || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        assignedBuses: parseInt(e.target.value),
                      })
                    }
                  />
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-slate-700 flex justify-end gap-4">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddRoute}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Route
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && selectedRoute && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-700">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">
                  Edit Route - {selectedRoute.routeNumber}
                </h2>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Route Name</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={formData.routeName || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, routeName: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Route Number</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={formData.routeNumber || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, routeNumber: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Start Point</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={formData.startPoint || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, startPoint: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">End Point</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={formData.endPoint || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, endPoint: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Distance (km)</label>
                  <input
                    type="number"
                    step="0.1"
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={formData.distance || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        distance: parseFloat(e.target.value),
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Duration (minutes)</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={formData.duration || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        duration: parseInt(e.target.value),
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Number of Stops</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={formData.stops || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        stops: parseInt(e.target.value),
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Status</label>
                  <select
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={formData.status || "active"}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        status: e.target.value as any,
                      })
                    }
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="under-review">Under Review</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Assigned Buses</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={formData.assignedBuses || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        assignedBuses: parseInt(e.target.value),
                      })
                    }
                  />
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-slate-700 flex justify-end gap-4">
              <button
                onClick={() => setShowEditModal(false)}
                className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleEditRoute}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Details Modal */}
      {showDetailsModal && selectedRoute && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-700">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">{selectedRoute.routeName}</h2>
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-slate-400">Route Number</div>
                  <div className="text-sm font-medium text-white flex items-center gap-2">
                    <Navigation className="w-4 h-4 text-purple-400" />
                    {selectedRoute.routeNumber}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Status</div>
                  <span
                    className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-medium border rounded-full ${getStatusBadgeClass(
                      selectedRoute.status
                    )}`}
                  >
                    {selectedRoute.status.replace("-", " ")}
                  </span>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Distance</div>
                  <div className="text-sm font-medium text-white">{selectedRoute.distance} km</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Duration</div>
                  <div className="text-sm font-medium text-white">{selectedRoute.duration} minutes</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Total Stops</div>
                  <div className="text-sm font-medium text-white">{selectedRoute.stops}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Assigned Buses</div>
                  <div className="text-sm font-medium text-white">{selectedRoute.assignedBuses}</div>
                </div>
              </div>

              {selectedRoute.stops_list && selectedRoute.stops_list.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium text-slate-400 mb-3">Route Stops</h4>
                  <div className="space-y-2">
                    {selectedRoute.stops_list.map((stop, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-purple-500/20 rounded-full flex items-center justify-center">
                          <span className="text-xs font-medium text-purple-400">
                            {index + 1}
                          </span>
                        </div>
                        <span className="text-sm text-white">{stop}</span>
                        {index === 0 && <span className="text-xs text-green-400">Start</span>}
                        {index === selectedRoute.stops_list!.length - 1 && (
                          <span className="text-xs text-red-400">End</span>
                        )}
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
