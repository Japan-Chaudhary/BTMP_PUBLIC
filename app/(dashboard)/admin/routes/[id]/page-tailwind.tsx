"use client";

import { useState } from "react";
import {
  MapPin,
  ArrowLeft,
  Edit,
  Trash2,
  Bus,
  Clock,
  Plus,
  X,
  Check,
  AlertCircle,
  IndianRupee,
} from "lucide-react";

interface StopData {
  id: string;
  name: string;
  distance: number;
  estimatedTime: number;
  fare: number;
}

interface RouteData {
  id: string;
  name: string;
  startPoint: string;
  endPoint: string;
  distance: number;
  estimatedTime: number;
  baseFare: number;
  status: "active" | "inactive" | "maintenance";
  stops: StopData[];
  buses: string[];
  operatingHours: {
    start: string;
    end: string;
  };
}

const mockRouteData: RouteData = {
  id: "1",
  name: "Gandhinagar - Ahmedabad",
  startPoint: "Gandhinagar Bus Stand",
  endPoint: "Ahmedabad Bus Stand",
  distance: 25,
  estimatedTime: 60,
  baseFare: 50,
  status: "active",
  stops: [
    { id: "1", name: "Gandhinagar Bus Stand", distance: 0, estimatedTime: 0, fare: 0 },
    { id: "2", name: "Sector 21", distance: 5, estimatedTime: 12, fare: 10 },
    { id: "3", name: "Infocity", distance: 10, estimatedTime: 25, fare: 20 },
    { id: "4", name: "Koba", distance: 15, estimatedTime: 35, fare: 30 },
    { id: "5", name: "Chandkheda", distance: 20, estimatedTime: 45, fare: 40 },
    { id: "6", name: "Ahmedabad Bus Stand", distance: 25, estimatedTime: 60, fare: 50 },
  ],
  buses: ["BUS-001", "BUS-002", "BUS-003"],
  operatingHours: {
    start: "06:00",
    end: "22:00",
  },
};

export default function RouteDetailsPage({ params }: { params: { id: string } }) {
  // TODO: Use params.id to fetch actual route data from backend
  console.log('Route ID:', params.id); // Debug log to satisfy linter until backend integration
  const [route] = useState<RouteData>(mockRouteData);
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editedRoute, setEditedRoute] = useState<RouteData>(route);
  const [showAddStopModal, setShowAddStopModal] = useState(false);

  const handleSave = () => {
    // In a real app, this would save to the backend
    console.log("Saving route data:", editedRoute);
    setIsEditing(false);
  };

  const handleDelete = () => {
    // In a real app, this would delete from the backend
    console.log("Deleting route:", route.id);
    setShowDeleteModal(false);
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "inactive":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      case "maintenance":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const addNewStop = (newStop: Omit<StopData, "id">) => {
    const stopWithId: StopData = {
      ...newStop,
      id: (editedRoute.stops.length + 1).toString(),
    };
    setEditedRoute({
      ...editedRoute,
      stops: [...editedRoute.stops, stopWithId].sort((a, b) => a.distance - b.distance),
    });
    setShowAddStopModal(false);
  };

  const removeStop = (stopId: string) => {
    setEditedRoute({
      ...editedRoute,
      stops: editedRoute.stops.filter(stop => stop.id !== stopId),
    });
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
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">{route.name}</h1>
                <p className="text-slate-400">{route.distance} km • {route.estimatedTime} min</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={`inline-flex items-center gap-1 px-3 py-1 text-sm font-medium border rounded-full ${getStatusBadgeClass(
                route.status
              )}`}
            >
              {route.status === "active" && <Check className="w-4 h-4" />}
              {route.status === "inactive" && <X className="w-4 h-4" />}
              {route.status === "maintenance" && <AlertCircle className="w-4 h-4" />}
              {route.status}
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

      {/* Route Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Basic Information */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Basic Information</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-400">Route Name</label>
              <input
                type="text"
                value={isEditing ? editedRoute.name : route.name}
                onChange={(e) => setEditedRoute({ ...editedRoute, name: e.target.value })}
                disabled={!isEditing}
                className="mt-1 w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white disabled:opacity-50"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-400">Start Point</label>
              <input
                type="text"
                value={isEditing ? editedRoute.startPoint : route.startPoint}
                onChange={(e) => setEditedRoute({ ...editedRoute, startPoint: e.target.value })}
                disabled={!isEditing}
                className="mt-1 w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white disabled:opacity-50"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-400">End Point</label>
              <input
                type="text"
                value={isEditing ? editedRoute.endPoint : route.endPoint}
                onChange={(e) => setEditedRoute({ ...editedRoute, endPoint: e.target.value })}
                disabled={!isEditing}
                className="mt-1 w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white disabled:opacity-50"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-slate-400">Distance (km)</label>
                <input
                  type="number"
                  value={isEditing ? editedRoute.distance : route.distance}
                  onChange={(e) => setEditedRoute({ ...editedRoute, distance: parseInt(e.target.value) })}
                  disabled={!isEditing}
                  className="mt-1 w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white disabled:opacity-50"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-400">Est. Time (min)</label>
                <input
                  type="number"
                  value={isEditing ? editedRoute.estimatedTime : route.estimatedTime}
                  onChange={(e) => setEditedRoute({ ...editedRoute, estimatedTime: parseInt(e.target.value) })}
                  disabled={!isEditing}
                  className="mt-1 w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white disabled:opacity-50"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-400">Base Fare (₹)</label>
              <input
                type="number"
                value={isEditing ? editedRoute.baseFare : route.baseFare}
                onChange={(e) => setEditedRoute({ ...editedRoute, baseFare: parseInt(e.target.value) })}
                disabled={!isEditing}
                className="mt-1 w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white disabled:opacity-50"
              />
            </div>
          </div>
        </div>

        {/* Operating Information */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Operating Information</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-400">Status</label>
              <select
                value={isEditing ? editedRoute.status : route.status}
                onChange={(e) => setEditedRoute({ ...editedRoute, status: e.target.value as RouteData['status'] })}
                disabled={!isEditing}
                className="mt-1 w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white disabled:opacity-50"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="maintenance">Maintenance</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-400">Operating Hours</label>
              <div className="grid grid-cols-2 gap-4 mt-1">
                <input
                  type="time"
                  value={isEditing ? editedRoute.operatingHours.start : route.operatingHours.start}
                  onChange={(e) => setEditedRoute({
                    ...editedRoute,
                    operatingHours: { ...editedRoute.operatingHours, start: e.target.value }
                  })}
                  disabled={!isEditing}
                  className="px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white disabled:opacity-50"
                />
                <input
                  type="time"
                  value={isEditing ? editedRoute.operatingHours.end : route.operatingHours.end}
                  onChange={(e) => setEditedRoute({
                    ...editedRoute,
                    operatingHours: { ...editedRoute.operatingHours, end: e.target.value }
                  })}
                  disabled={!isEditing}
                  className="px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white disabled:opacity-50"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-400">Assigned Buses</label>
              <div className="mt-2 space-y-2">
                {(isEditing ? editedRoute.buses : route.buses).map((bus) => (
                  <div key={bus} className="flex items-center gap-2">
                    <Bus className="w-4 h-4 text-purple-400" />
                    <span className="text-sm text-white">{bus}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Route Stops */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Route Stops</h3>
          {isEditing && (
            <button
              onClick={() => setShowAddStopModal(true)}
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Stop
            </button>
          )}
        </div>
        <div className="space-y-3">
          {(isEditing ? editedRoute.stops : route.stops).map((stop, index) => (
            <div key={stop.id} className="bg-slate-700/30 rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-medium text-white">{stop.name}</h4>
                    <div className="flex items-center gap-4 text-sm text-slate-400 mt-1">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {stop.distance} km
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {stop.estimatedTime} min
                      </span>
                      <span className="flex items-center gap-1">
                        <IndianRupee className="w-3 h-3" />
                        {stop.fare}
                      </span>
                    </div>
                  </div>
                </div>
                {isEditing && index > 0 && index < (isEditing ? editedRoute.stops : route.stops).length - 1 && (
                  <button
                    onClick={() => removeStop(stop.id)}
                    className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Save Button */}
      {isEditing && (
        <div className="flex justify-end gap-4">
          <button
            onClick={() => {
              setIsEditing(false);
              setEditedRoute(route);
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

      {/* Add Stop Modal */}
      {showAddStopModal && (
        <AddStopModal
          onAdd={addNewStop}
          onClose={() => setShowAddStopModal(false)}
        />
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 max-w-md w-full mx-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-500/20 rounded-full flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-red-400" />
              </div>
              <h3 className="text-lg font-bold text-white">Delete Route</h3>
            </div>
            <p className="text-slate-300 mb-6">
              Are you sure you want to delete {route.name}? This action cannot be undone.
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

function AddStopModal({ onAdd, onClose }: { onAdd: (stop: Omit<StopData, "id">) => void; onClose: () => void }) {
  const [newStop, setNewStop] = useState({
    name: "",
    distance: 0,
    estimatedTime: 0,
    fare: 0,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newStop.name && newStop.distance >= 0 && newStop.estimatedTime >= 0 && newStop.fare >= 0) {
      onAdd(newStop);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 max-w-md w-full mx-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-white">Add New Stop</h3>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-400">Stop Name</label>
            <input
              type="text"
              value={newStop.name}
              onChange={(e) => setNewStop({ ...newStop, name: e.target.value })}
              className="mt-1 w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-400">Distance (km)</label>
              <input
                type="number"
                value={newStop.distance}
                onChange={(e) => setNewStop({ ...newStop, distance: parseInt(e.target.value) })}
                className="mt-1 w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white"
                min="0"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-400">Time (min)</label>
              <input
                type="number"
                value={newStop.estimatedTime}
                onChange={(e) => setNewStop({ ...newStop, estimatedTime: parseInt(e.target.value) })}
                className="mt-1 w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white"
                min="0"
                required
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-400">Fare (₹)</label>
            <input
              type="number"
              value={newStop.fare}
              onChange={(e) => setNewStop({ ...newStop, fare: parseInt(e.target.value) })}
              className="mt-1 w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white"
              min="0"
              required
            />
          </div>
          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              Add Stop
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
