"use client";

import { useState } from "react";
import {
  Bus,
  ArrowLeft,
  Edit,
  Trash2,
  User,
  MapPin,
  Calendar,
  Settings,
  Plus,
  X,
  Check,
  AlertCircle,
} from "lucide-react";

interface BusData {
  id: string;
  busNumber: string;
  capacity: number;
  route: string;
  driver: {
    name: string;
    phone: string;
    license: string;
  };
  status: "active" | "maintenance" | "inactive";
  lastMaintenance: string;
  nextMaintenance: string;
  fuelType: string;
  registrationNumber: string;
  insuranceExpiry: string;
  features: string[];
}

const mockBusData: BusData = {
  id: "1",
  busNumber: "BUS-001",
  capacity: 40,
  route: "Gandhinagar - Ahmedabad",
  driver: {
    name: "John Doe",
    phone: "+91 98765 43210",
    license: "GJ-01-2023-001234",
  },
  status: "active",
  lastMaintenance: "2025-01-15",
  nextMaintenance: "2025-02-15",
  fuelType: "Diesel",
  registrationNumber: "GJ-01-AB-1234",
  insuranceExpiry: "2025-12-31",
  features: ["AC", "WiFi", "GPS Tracking", "CCTV", "Emergency Exit"],
};

export default function BusDetailsPage({ params }: { params: { id: string } }) {
  const [bus] = useState<BusData>(mockBusData);
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editedBus, setEditedBus] = useState<BusData>(bus);

  const handleSave = () => {
    // In a real app, this would save to the backend
    console.log("Saving bus data:", editedBus);
    setIsEditing(false);
  };

  const handleDelete = () => {
    // In a real app, this would delete from the backend
    console.log("Deleting bus:", bus.id);
    setShowDeleteModal(false);
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "maintenance":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "inactive":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-linear-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
                <Bus className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">{bus.busNumber}</h1>
                <p className="text-slate-400">{bus.route}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={`inline-flex items-center gap-1 px-3 py-1 text-sm font-medium border rounded-full ${getStatusBadgeClass(
                bus.status
              )}`}
            >
              {bus.status === "active" && <Check className="w-4 h-4" />}
              {bus.status === "maintenance" && <AlertCircle className="w-4 h-4" />}
              {bus.status === "inactive" && <X className="w-4 h-4" />}
              {bus.status}
            </span>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              <Edit className="w-4 h-4" />
              {isEditing ? "Cancel" : "Edit"}
            </button>
            <button
              onClick={() => setShowDeleteModal(true)}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* Bus Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Basic Information */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Basic Information</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-400">Bus Number</label>
              <input
                type="text"
                value={isEditing ? editedBus.busNumber : bus.busNumber}
                onChange={(e) => setEditedBus({ ...editedBus, busNumber: e.target.value })}
                disabled={!isEditing}
                className="mt-1 w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white disabled:opacity-50"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-400">Capacity</label>
              <input
                type="number"
                value={isEditing ? editedBus.capacity : bus.capacity}
                onChange={(e) => setEditedBus({ ...editedBus, capacity: parseInt(e.target.value) })}
                disabled={!isEditing}
                className="mt-1 w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white disabled:opacity-50"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-400">Route</label>
              <input
                type="text"
                value={isEditing ? editedBus.route : bus.route}
                onChange={(e) => setEditedBus({ ...editedBus, route: e.target.value })}
                disabled={!isEditing}
                className="mt-1 w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white disabled:opacity-50"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-400">Fuel Type</label>
              <select
                value={isEditing ? editedBus.fuelType : bus.fuelType}
                onChange={(e) => setEditedBus({ ...editedBus, fuelType: e.target.value })}
                disabled={!isEditing}
                className="mt-1 w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white disabled:opacity-50"
              >
                <option value="Diesel">Diesel</option>
                <option value="Petrol">Petrol</option>
                <option value="CNG">CNG</option>
                <option value="Electric">Electric</option>
              </select>
            </div>
          </div>
        </div>

        {/* Driver Information */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Driver Information</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-400">Driver Name</label>
              <input
                type="text"
                value={isEditing ? editedBus.driver.name : bus.driver.name}
                onChange={(e) => setEditedBus({
                  ...editedBus,
                  driver: { ...editedBus.driver, name: e.target.value }
                })}
                disabled={!isEditing}
                className="mt-1 w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white disabled:opacity-50"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-400">Phone Number</label>
              <input
                type="tel"
                value={isEditing ? editedBus.driver.phone : bus.driver.phone}
                onChange={(e) => setEditedBus({
                  ...editedBus,
                  driver: { ...editedBus.driver, phone: e.target.value }
                })}
                disabled={!isEditing}
                className="mt-1 w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white disabled:opacity-50"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-400">License Number</label>
              <input
                type="text"
                value={isEditing ? editedBus.driver.license : bus.driver.license}
                onChange={(e) => setEditedBus({
                  ...editedBus,
                  driver: { ...editedBus.driver, license: e.target.value }
                })}
                disabled={!isEditing}
                className="mt-1 w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white disabled:opacity-50"
              />
            </div>
          </div>
        </div>

        {/* Maintenance Information */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Maintenance Information</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-400">Last Maintenance</label>
              <input
                type="date"
                value={isEditing ? editedBus.lastMaintenance : bus.lastMaintenance}
                onChange={(e) => setEditedBus({ ...editedBus, lastMaintenance: e.target.value })}
                disabled={!isEditing}
                className="mt-1 w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white disabled:opacity-50"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-400">Next Maintenance</label>
              <input
                type="date"
                value={isEditing ? editedBus.nextMaintenance : bus.nextMaintenance}
                onChange={(e) => setEditedBus({ ...editedBus, nextMaintenance: e.target.value })}
                disabled={!isEditing}
                className="mt-1 w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white disabled:opacity-50"
              />
            </div>
          </div>
        </div>

        {/* Legal Information */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Legal Information</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-400">Registration Number</label>
              <input
                type="text"
                value={isEditing ? editedBus.registrationNumber : bus.registrationNumber}
                onChange={(e) => setEditedBus({ ...editedBus, registrationNumber: e.target.value })}
                disabled={!isEditing}
                className="mt-1 w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white disabled:opacity-50"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-400">Insurance Expiry</label>
              <input
                type="date"
                value={isEditing ? editedBus.insuranceExpiry : bus.insuranceExpiry}
                onChange={(e) => setEditedBus({ ...editedBus, insuranceExpiry: e.target.value })}
                disabled={!isEditing}
                className="mt-1 w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white disabled:opacity-50"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bus Features */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Bus Features</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {["AC", "WiFi", "GPS Tracking", "CCTV", "Emergency Exit", "USB Charging", "Audio System", "LED Display"].map((feature) => (
            <label key={feature} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isEditing ? editedBus.features.includes(feature) : bus.features.includes(feature)}
                onChange={(e) => {
                  if (isEditing) {
                    const features = e.target.checked
                      ? [...editedBus.features, feature]
                      : editedBus.features.filter(f => f !== feature);
                    setEditedBus({ ...editedBus, features });
                  }
                }}
                disabled={!isEditing}
                className="w-4 h-4 text-purple-600 bg-slate-700 border-slate-600 rounded focus:ring-purple-500 disabled:opacity-50"
              />
              <span className="text-sm text-white">{feature}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Save Button */}
      {isEditing && (
        <div className="flex justify-end gap-4">
          <button
            onClick={() => {
              setIsEditing(false);
              setEditedBus(bus);
            }}
            className="px-6 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Save Changes
          </button>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 max-w-md w-full mx-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-500/20 rounded-full flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-red-400" />
              </div>
              <h3 className="text-lg font-bold text-white">Delete Bus</h3>
            </div>
            <p className="text-slate-300 mb-6">
              Are you sure you want to delete {bus.busNumber}? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-4">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
