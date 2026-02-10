"use client";

import { useState } from "react";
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
} from "lucide-react";
import "./buses.css";

interface BusData {
  id: string;
  busNumber: string;
  registrationNumber: string;
  capacity: number;
  year: number;
  status: "active" | "inactive";
  route: string;
}

export default function BusesPage() {
  const [buses, setBuses] = useState<BusData[]>([
    {
      id: "1",
      busNumber: "BUS-001",
      registrationNumber: "GJ-02-AB-1234",
      capacity: 52,
      year: 2022,
      status: "active",
      route: "Deesa",
    },
    {
      id: "2",
      busNumber: "BUS-002",
      registrationNumber: "GJ-02-AB-5678",
      capacity: 52,
      year: 2023,
      status: "active",
      route: "Palanpur",
    },
    {
      id: "3",
      busNumber: "BUS-003",
      registrationNumber: "GJ-02-AB-9012",
      capacity: 40,
      year: 2021,
      status: "inactive",
      route: "Mehsana",
    },
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedBus, setSelectedBus] = useState<BusData | null>(null);
  const [formData, setFormData] = useState<Partial<BusData>>({});

  const filteredBuses = buses.filter((bus) => {
    const matchesSearch =
      bus.busNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bus.registrationNumber
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      bus.route.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter = filterStatus === "all" || bus.status === filterStatus;

    return matchesSearch && matchesFilter;
  });

  const handleAddBus = () => {
    if (!formData.busNumber || !formData.registrationNumber) return;

    const newBus: BusData = {
      id: String(buses.length + 1),
      busNumber: formData.busNumber || "",
      registrationNumber: formData.registrationNumber || "",
      capacity: formData.capacity || 40,
      year: formData.year || new Date().getFullYear(),
      status: (formData.status as any) || "active",
      route: formData.route || "",
    };

    setBuses([...buses, newBus]);
    setShowAddModal(false);
    setFormData({});
  };

  const handleEditBus = () => {
    if (!selectedBus) return;

    setBuses(
      buses.map((bus) =>
        bus.id === selectedBus.id ? { ...bus, ...formData } : bus,
      ),
    );
    setShowEditModal(false);
    setSelectedBus(null);
    setFormData({});
  };

  const handleDeleteBus = (id: string) => {
    if (confirm("Are you sure you want to delete this bus?")) {
      setBuses(buses.filter((bus) => bus.id !== id));
    }
  };

  const openEditModal = (bus: BusData) => {
    setSelectedBus(bus);
    setFormData(bus);
    setShowEditModal(true);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <CheckCircle2 className="w-4 h-4" />;
      case "maintenance":
        return <AlertCircle className="w-4 h-4" />;
      case "inactive":
        return <Clock className="w-4 h-4" />;
      default:
        return <CheckCircle2 className="w-4 h-4" />;
    }
  };

  const stats = [
    { label: "Total Buses", value: buses.length, color: "#6366f1" },
    {
      label: "Active",
      value: buses.filter((b) => b.status === "active").length,
      color: "#10b981",
    },
    {
      label: "Inactive",
      value: buses.filter((b) => b.status === "inactive").length,
      color: "#ef4444",
    },
  ];

  return (
    <div className="buses-page  px-8 py-8">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Bus Fleet Management</h1>
          <p className="page-subtitle">
            Manage and monitor your entire bus fleet
          </p>
        </div>
        <button className="btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus className="w-5 h-5" />
          Add New Bus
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
            placeholder="Search by bus number, registration, route..."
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
          </select>
        </div>
      </div>

      {/* Buses Table */}
      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Bus Number</th>
              <th>Registration</th>

              <th>Capacity</th>
              <th>Status</th>
              <th>Route</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBuses.map((bus, index) => (
              <tr key={bus.id} style={{ animationDelay: `${index * 0.05}s` }}>
                <td>
                  <div className="cell-with-icon">
                    <div className="bus-icon-mini">
                      <Bus className="w-4 h-4" />
                    </div>
                    <span className="font-semibold">{bus.busNumber}</span>
                  </div>
                </td>
                <td>{bus.registrationNumber}</td>

                <td>{bus.capacity} seats</td>
                <td>
                  <span className={`status-badge status-${bus.status}`}>
                    {getStatusIcon(bus.status)}
                    {bus.status}
                  </span>
                </td>
                <td>
                  <div className="cell-with-icon">
                    <MapPin className="w-4 h-4 text-secondary" />
                    {bus.route}
                  </div>
                </td>

                <td>
                  <div className="action-buttons">
                    <button
                      className="action-btn action-btn-edit"
                      onClick={() => openEditModal(bus)}
                      title="Edit"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      className="action-btn action-btn-delete"
                      onClick={() => handleDeleteBus(bus.id)}
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Add New Bus</h2>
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
                  <label className="form-label">Bus Number *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g., BUS-006"
                    value={formData.busNumber || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, busNumber: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Registration Number *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g., GJ-02-AB-1234"
                    value={formData.registrationNumber || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        registrationNumber: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Year</label>
                  <input
                    type="number"
                    className="form-input"
                    placeholder="2024"
                    value={formData.year || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        year: parseInt(e.target.value),
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Capacity</label>
                  <input
                    type="number"
                    className="form-input"
                    placeholder="40"
                    value={formData.capacity || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        capacity: parseInt(e.target.value),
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
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Route</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g., Mehsana"
                    value={formData.route || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, route: e.target.value })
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
              <button className="btn-primary" onClick={handleAddBus}>
                <Plus className="w-4 h-4" />
                Add Bus
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && selectedBus && (
        <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">
                Edit Bus - {selectedBus.busNumber}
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
                  <label className="form-label">Bus Number</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.busNumber || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, busNumber: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Registration Number</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.registrationNumber || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        registrationNumber: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Year</label>
                  <input
                    type="number"
                    className="form-input"
                    value={formData.year || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        year: parseInt(e.target.value),
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Capacity</label>
                  <input
                    type="number"
                    className="form-input"
                    value={formData.capacity || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        capacity: parseInt(e.target.value),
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
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Route</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.route || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, route: e.target.value })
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
              <button className="btn-primary" onClick={handleEditBus}>
                <CheckCircle2 className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
