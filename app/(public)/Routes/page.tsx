"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Bus,
  MapPin,
  Search,
  Navigation,
  ChevronRight,
  Loader2,
  AlertCircle,
  Circle,
  Route,
  Clock,
  Ruler,
} from "lucide-react";

type RouteData = {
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
  assignedBuses: number;
};

const QUICK_CHIPS = [
  "Kanodar",
  "Siddpur",
  "Palanpur",
  "Kherva",
  "Unjha",
];

export default function BusFinderPage() {
  const [searchInput, setSearchInput] = useState("");
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<RouteData[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [userStop, setUserStop] = useState("");
  const [allRoutes, setAllRoutes] = useState<RouteData[]>([]);
  const [routesLoading, setRoutesLoading] = useState(true);

  // Fetch all routes from DB on mount
  useEffect(() => {
    const fetchRoutes = async () => {
      try {
        const res = await fetch("/api/routes/public");
        const json = await res.json();
        if (json.success) {
          setAllRoutes(json.data);
        }
      } catch (err) {
        console.error("Failed to load routes:", err);
      } finally {
        setRoutesLoading(false);
      }
    };
    fetchRoutes();
  }, []);

  const handleSearch = async () => {
    if (!searchInput.trim()) return;
    setLoading(true);
    setSearched(false);

    // Small delay for UX feedback
    await new Promise((r) => setTimeout(r, 400));

    const query = searchInput.trim().toLowerCase();
    const filtered = allRoutes.filter(
      (r) =>
        r.routeName.toLowerCase().includes(query) ||
        r.routeNumber.toLowerCase().includes(query) ||
        r.description.toLowerCase().includes(query) ||
        r.stops.some((s) => s.toLowerCase().includes(query)),
    );

    setUserStop(searchInput.trim());
    setResults(filtered);
    setLoading(false);
    setSearched(true);
    setExpandedId(filtered[0]?._id ?? null);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200">
      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-[#0f172a]/90 backdrop-blur-md border-b border-purple-900/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center shadow-lg group-hover:shadow-purple-500/40 transition-shadow">
              <Bus className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-extrabold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              BusTrack Pro
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-slate-400 hover:text-white transition-colors px-3 py-1.5 rounded-lg hover:bg-white/5"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="text-sm font-semibold text-white px-4 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-500 shadow-md shadow-purple-900/40 hover:-translate-y-0.5 hover:shadow-purple-500/50 transition-all"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Search */}
      <section className="pt-28 pb-10 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/60 border border-purple-700/40 text-purple-300 text-sm font-medium mb-6">
            <Navigation className="w-4 h-4" />
            Route Finder — No login required
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-4">
            Find Your{" "}
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-blue-400 bg-clip-text text-transparent">
              Bus Route
            </span>
          </h1>
          <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
            Enter your boarding stop to see all buses passing through it, with
            the full route from origin to Ganpat University.
          </p>

          {/* Search Bar */}
          <div className="flex items-center gap-2 bg-white/5 border border-purple-700/30 rounded-2xl p-2 shadow-xl shadow-purple-950/40 focus-within:border-purple-500/60 transition-colors">
            <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-purple-900/50 flex items-center justify-center ml-1">
              <MapPin className="w-5 h-5 text-purple-400" />
            </div>
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={routesLoading ? "Loading routes…" : "Enter your boarding stop (e.g. kanodar, siddpur…)"}
              disabled={routesLoading}
              className="flex-1 bg-transparent text-white placeholder-slate-500 text-base outline-none py-2 min-w-0"
            />
            <button
              onClick={handleSearch}
              disabled={loading || !searchInput.trim() || routesLoading}
              className="flex-shrink-0 flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-500 text-white font-semibold text-sm shadow-lg shadow-purple-900/40 hover:shadow-purple-500/50 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 transition-all"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Search className="w-4 h-4" />
              )}
              <span className="hidden sm:inline">
                {loading ? "Searching…" : "Search"}
              </span>
            </button>
          </div>

          {/* Quick chips */}
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip}
                onClick={() => setSearchInput(chip)}
                className="text-xs px-3 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-slate-400 hover:border-purple-600/50 hover:text-purple-300 transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="pb-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Loading skeleton */}
          {loading && (
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-purple-900/30 bg-white/[0.02] p-6 animate-pulse"
                >
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-16 h-7 rounded-lg bg-slate-700/60" />
                    <div className="w-40 h-5 rounded bg-slate-700/60" />
                  </div>
                  <div className="space-y-4">
                    {[1, 2, 3, 4].map((j) => (
                      <div key={j} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-slate-700/60" />
                        <div
                          className="h-4 rounded bg-slate-700/60"
                          style={{ width: `${40 + j * 12}%` }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* No results */}
          {searched && !loading && results.length === 0 && (
            <div className="text-center py-20">
              <div className="w-16 h-16 rounded-2xl bg-red-950/40 border border-red-800/30 flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8 text-red-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                No buses found
              </h3>
              <p className="text-slate-400 max-w-sm mx-auto">
                No routes pass through{" "}
                <span className="text-purple-300 font-semibold">
                  &quot;{userStop}&quot;
                </span>
                . Try one of the quick chips above.
              </p>
            </div>
          )}

          {/* Results header */}
          {searched && !loading && results.length > 0 && (
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-slate-400 text-sm">
                  Buses passing through{" "}
                  <span className="text-purple-300 font-semibold">
                    &quot;{userStop}&quot;
                  </span>
                </p>
                <h2 className="text-xl font-bold text-white">
                  {results.length} {results.length === 1 ? "Route" : "Routes"}{" "}
                  Found
                </h2>
              </div>
              <span className="text-xs px-3 py-1.5 rounded-full bg-green-950/50 border border-green-700/40 text-green-400 font-medium">
                ● Live Data
              </span>
            </div>
          )}

          {/* Route Cards */}
          {!loading && results.length > 0 && (
            <div className="space-y-4">
              {results.map((route) => {
                const isExpanded = expandedId === route._id;

                return (
                  <div
                    key={route._id}
                    className={`rounded-2xl border transition-all duration-300 overflow-hidden ${isExpanded
                        ? "border-purple-600/50 bg-purple-950/20 shadow-xl shadow-purple-950/30"
                        : "border-purple-900/30 bg-white/[0.02] hover:border-purple-700/40 hover:bg-white/[0.03]"
                      }`}
                  >
                    {/* Card Header */}
                    <button
                      className="w-full text-left px-5 sm:px-6 py-5 flex items-center justify-between gap-4"
                      onClick={() =>
                        setExpandedId(isExpanded ? null : route._id)
                      }
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="flex-shrink-0 px-3 py-1.5 rounded-xl bg-gradient-to-br from-purple-700 to-blue-600 text-white font-extrabold text-sm tracking-wide shadow-md">
                          {route.routeNumber}
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <p className="font-bold text-white text-base sm:text-lg">
                              {route.routeName}
                            </p>
                            <span
                              className={`text-xs px-2 py-0.5 rounded-full font-semibold ${route.isActive
                                  ? "bg-green-950/60 border border-green-700/40 text-green-400"
                                  : "bg-slate-800 border border-slate-600 text-slate-400"
                                }`}
                            >
                              {route.isActive
                                ? "● Active"
                                : "○ Inactive"}
                            </span>
                          </div>
                          <p className="text-slate-400 text-xs mt-1 flex items-center gap-1 flex-wrap">
                            <Route className="w-3 h-3 flex-shrink-0" />
                            <span className="capitalize">
                              {route.stops[0] || "—"}
                            </span>
                            <ChevronRight className="w-3 h-3" />
                            <span>{route.stops[route.stops.length - 1] || "—"}</span>
                          </p>
                        </div>
                      </div>

                      {/* Meta — desktop only */}
                      <div className="hidden md:flex items-center gap-4 flex-shrink-0">
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          Every {route.frequency} min
                        </span>
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                          <Bus className="w-3.5 h-3.5" />
                          {route.assignedBuses} bus{route.assignedBuses !== 1 ? "es" : ""}
                        </span>
                      </div>

                      <ChevronRight
                        className={`w-5 h-5 text-slate-500 flex-shrink-0 transition-transform duration-300 ${isExpanded ? "rotate-90" : ""
                          }`}
                      />
                    </button>

                    {/* Expanded timeline */}
                    {isExpanded && (
                      <div className="px-5 sm:px-6 pb-6 border-t border-purple-900/30 pt-5">
                        {/* Info pills */}
                        <div className="flex flex-wrap gap-2 mb-6">
                          <span className="text-xs px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
                            🕐 First: {route.startTime}
                          </span>
                          <span className="text-xs px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
                            🕙 Last: {route.endTime}
                          </span>
                          <span className="text-xs px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
                            ⏱ Every {route.frequency} min
                          </span>
                          <span className="text-xs px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
                            🚌 {route.assignedBuses} bus{route.assignedBuses !== 1 ? "es" : ""} assigned
                          </span>
                          <span className="text-xs px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
                            🛑 {route.stops.length} stops
                          </span>
                        </div>

                        <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-4">
                          Full Route
                        </p>

                        {/* Timeline */}
                        <ol>
                          {route.stops.map((stop, idx) => {
                            const isFirst = idx === 0;
                            const isLast = idx === route.stops.length - 1;
                            const isLastItem = idx === route.stops.length - 1;
                            const isUserStop =
                              stop
                                .toLowerCase()
                                .includes(userStop.toLowerCase()) ||
                              userStop
                                .toLowerCase()
                                .includes(stop.toLowerCase());

                            return (
                              <li
                                key={idx}
                                className="relative flex gap-4 group"
                              >
                                {!isLastItem && (
                                  <div className="absolute left-[13px] top-7 bottom-0 w-px bg-gradient-to-b from-slate-600/50 to-transparent" />
                                )}

                                {/* Dot */}
                                <div className="flex-shrink-0 mt-1.5 z-10">
                                  {isUserStop ? (
                                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-purple-500/40 ring-2 ring-purple-400/30 ring-offset-2 ring-offset-[#0f172a]">
                                      <MapPin className="w-3.5 h-3.5 text-white" />
                                    </div>
                                  ) : isFirst || isLast ? (
                                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-md">
                                      <Circle className="w-3 h-3 text-white fill-white" />
                                    </div>
                                  ) : (
                                    <div className="w-7 h-7 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center group-hover:border-slate-500 transition-colors">
                                      <div className="w-2 h-2 rounded-full bg-slate-500 group-hover:bg-slate-400 transition-colors" />
                                    </div>
                                  )}
                                </div>

                                {/* Stop name */}
                                <div
                                  className={`flex-1 pb-5 ${isUserStop ? "-mx-1" : ""}`}
                                >
                                  <div
                                    className={`flex items-start justify-between gap-3 ${isUserStop
                                        ? "bg-purple-950/40 border border-purple-700/40 rounded-xl px-4 py-3"
                                        : ""
                                      }`}
                                  >
                                    <div>
                                      <p
                                        className={`font-semibold leading-tight capitalize ${isUserStop
                                            ? "text-purple-200 text-base"
                                            : isFirst || isLast
                                              ? "text-blue-300 text-sm"
                                              : "text-slate-300 text-sm"
                                          }`}
                                      >
                                        {stop}
                                      </p>
                                      {isUserStop && (
                                        <span className="inline-block mt-1 text-xs font-semibold text-purple-400 bg-purple-900/50 px-2 py-0.5 rounded-full">
                                          Your Boarding Stop
                                        </span>
                                      )}
                                      {isFirst && !isUserStop && (
                                        <span className="inline-block mt-0.5 text-xs text-blue-400">
                                          Starting Point
                                        </span>
                                      )}
                                      {isLast && !isUserStop && (
                                        <span className="inline-block mt-0.5 text-xs text-cyan-400">
                                          Final Destination
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </li>
                            );
                          })}
                        </ol>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Empty state */}
          {!searched && !loading && (
            <div className="text-center py-16">
              <div className="w-20 h-20 rounded-3xl bg-purple-950/40 border border-purple-800/30 flex items-center justify-center mx-auto mb-5">
                <Bus className="w-10 h-10 text-purple-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                {routesLoading ? "Loading routes from database…" : "Start your search"}
              </h3>
              <p className="text-slate-400 max-w-xs mx-auto text-sm">
                {routesLoading
                  ? "Please wait, fetching the latest route data."
                  : `${allRoutes.length} route${allRoutes.length !== 1 ? "s" : ""} available. Enter your boarding stop above to find all buses passing through your area.`}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-purple-900/20 py-6 px-4 text-center text-slate-500 text-sm">
        <p>&copy; 2026 BusTrack Pro. All rights reserved.</p>
      </footer>
    </div>
  );
}
