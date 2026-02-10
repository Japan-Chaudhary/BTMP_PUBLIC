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
import "./routes.css";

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
    <div className="routes-page px-8 py-8">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Route Management</h1>
          <p className="page-subtitle">Configure and monitor all bus routes</p>
        </div>
        <button className="btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus className="w-5 h-5" />
          Add New Route
        </button>
      </div>

      {/* Stats Cards */}
      <div className="stats-row">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="stat-card-small"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="stat-label">{stat.label}</div>
            <div className="stat-value-large" style={{ color: stat.color }}>
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* Filters and Search */}
      <div className="table-controls">
        <div className="search-box">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search by route name, number, or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input-table"
          />
        </div>
        <div className="filter-controls">
          <Filter className="w-5 h-5" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="under-review">Under Review</option>
          </select>
        </div>
      </div>

      {/* Routes Grid */}
      <div className="routes-grid">
        {filteredRoutes.map((route, index) => (
          <div
            key={route.id}
            className="route-card"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="route-card-header">
              <div className="route-badge">
                <Navigation className="w-4 h-4" />
                {route.routeNumber}
              </div>
              <span className={`status-badge status-${route.status}`}>
                {route.status === "active" ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <Clock className="w-4 h-4" />
                )}
                {route.status.replace("-", " ")}
              </span>
            </div>

            <h3 className="route-name">{route.routeName}</h3>

            <div className="route-path">
              <div className="path-point">
                <MapPin className="w-4 h-4" />
                <span>{route.startPoint}</span>
              </div>
              <div className="path-line"></div>
              <div className="path-point">
                <MapPin className="w-4 h-4" />
                <span>{route.endPoint}</span>
              </div>
            </div>

            <div className="route-stats-grid">
              <div className="route-stat">
                <div className="route-stat-label">Distance</div>
                <div className="route-stat-value">{route.distance} km</div>
              </div>
              <div className="route-stat">
                <div className="route-stat-label">Duration</div>
                <div className="route-stat-value">{route.duration} min</div>
              </div>
              <div className="route-stat">
                <div className="route-stat-label">Stops</div>
                <div className="route-stat-value">{route.stops}</div>
              </div>
              <div className="route-stat">
                <div className="route-stat-label">Buses</div>
                <div className="route-stat-value">{route.assignedBuses}</div>
              </div>
            </div>

            <div className="route-card-actions">
              <button
                className="route-action-btn route-btn-view"
                onClick={() => openDetailsModal(route)}
              >
                View Details
              </button>
              <button
                className="route-action-icon"
                onClick={() => openEditModal(route)}
                title="Edit"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                className="route-action-icon route-action-delete"
                onClick={() => handleDeleteRoute(route.id)}
                title="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Add New Route</h2>
              <button
                className="modal-close"
                onClick={() => setShowAddModal(false)}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Route Name *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g., Mehsana"
                    value={formData.routeName || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, routeName: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Route Number *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g., R-106"
                    value={formData.routeNumber || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, routeNumber: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Start Point</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Starting location"
                    value={formData.startPoint || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, startPoint: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">End Point</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Ending location"
                    value={formData.endPoint || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, endPoint: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Distance (km)</label>
                  <input
                    type="number"
                    step="0.1"
                    className="form-input"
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
                <div className="form-group">
                  <label className="form-label">Duration (minutes)</label>
                  <input
                    type="number"
                    className="form-input"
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
                <div className="form-group">
                  <label className="form-label">Number of Stops</label>
                  <input
                    type="number"
                    className="form-input"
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
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select
                    className="form-input"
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
                <div className="form-group">
                  <label className="form-label">Assigned Buses</label>
                  <input
                    type="number"
                    className="form-input"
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
            <div className="modal-footer">
              <button
                className="btn-secondary"
                onClick={() => setShowAddModal(false)}
              >
                Cancel
              </button>
              <button className="btn-primary" onClick={handleAddRoute}>
                <Plus className="w-4 h-4" />
                Add Route
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && selectedRoute && (
        <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">
                Edit Route - {selectedRoute.routeNumber}
              </h2>
              <button
                className="modal-close"
                onClick={() => setShowEditModal(false)}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Route Name</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.routeName || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, routeName: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Route Number</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.routeNumber || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, routeNumber: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Start Point</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.startPoint || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, startPoint: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">End Point</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.endPoint || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, endPoint: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Distance (km)</label>
                  <input
                    type="number"
                    step="0.1"
                    className="form-input"
                    value={formData.distance || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        distance: parseFloat(e.target.value),
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Duration (minutes)</label>
                  <input
                    type="number"
                    className="form-input"
                    value={formData.duration || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        duration: parseInt(e.target.value),
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Number of Stops</label>
                  <input
                    type="number"
                    className="form-input"
                    value={formData.stops || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        stops: parseInt(e.target.value),
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select
                    className="form-input"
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
                <div className="form-group">
                  <label className="form-label">Assigned Buses</label>
                  <input
                    type="number"
                    className="form-input"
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
            <div className="modal-footer">
              <button
                className="btn-secondary"
                onClick={() => setShowEditModal(false)}
              >
                Cancel
              </button>
              <button className="btn-primary" onClick={handleEditRoute}>
                <CheckCircle2 className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Details Modal */}
      {showDetailsModal && selectedRoute && (
        <div
          className="modal-overlay"
          onClick={() => setShowDetailsModal(false)}
        >
          <div
            className="modal-content details-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2 className="modal-title">{selectedRoute.routeName}</h2>
              <button
                className="modal-close"
                onClick={() => setShowDetailsModal(false)}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="modal-body">
              <div className="details-grid">
                <div className="detail-item">
                  <span className="detail-label">Route Number</span>
                  <span className="detail-value">
                    {selectedRoute.routeNumber}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Status</span>
                  <span
                    className={`status-badge status-${selectedRoute.status}`}
                  >
                    {selectedRoute.status.replace("-", " ")}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Distance</span>
                  <span className="detail-value">
                    {selectedRoute.distance} km
                  </span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Duration</span>
                  <span className="detail-value">
                    {selectedRoute.duration} minutes
                  </span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Total Stops</span>
                  <span className="detail-value">{selectedRoute.stops}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Assigned Buses</span>
                  <span className="detail-value">
                    {selectedRoute.assignedBuses}
                  </span>
                </div>
              </div>

              {selectedRoute.stops_list &&
                selectedRoute.stops_list.length > 0 && (
                  <div className="stops-section">
                    <h3 className="section-subtitle">Route Stops</h3>
                    <div className="stops-timeline">
                      {selectedRoute.stops_list.map((stop, index) => (
                        <div key={index} className="stop-item">
                          <div className="stop-marker">
                            {index === 0 ||
                            index === selectedRoute.stops_list!.length - 1 ? (
                              <MapPin className="w-4 h-4" />
                            ) : (
                              <div className="stop-dot"></div>
                            )}
                          </div>
                          <div className="stop-content">
                            <span className="stop-name">{stop}</span>
                            <span className="stop-index">Stop {index + 1}</span>
                          </div>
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
