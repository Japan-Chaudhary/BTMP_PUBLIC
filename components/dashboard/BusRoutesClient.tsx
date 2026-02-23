"use client";

// ============================================
// FILE: components/dashboard/BusRoutesClient.tsx
// PURPOSE: CLIENT component for the Bus Routes page.
//          Receives server-fetched routes & buses as props.
//          Provides search/filter and expandable route cards with stop timeline.
// ============================================

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
    MapPin,
    Bus,
    Search,
    ChevronDown,
    Clock,
    ArrowLeft,
    RefreshCw,
    Filter,
} from "lucide-react";

interface RouteData {
    _id: string;
    routeNumber: string;
    routeName: string;
    description: string;
    color: string;
    stops: string[];
    startTime: string;
    endTime: string;
    frequency: number;
    isActive: boolean;
}

interface BusData {
    _id: string;
    busNumber: string;
    routeId: string;
    routeName: string;
    nextStop: string;
    status: string;
    estimatedTime: string;
    capacity: number;
    currentPassengers?: number;
}

interface BusRoutesClientProps {
    routes: RouteData[];
    buses: BusData[];
}

type FilterType = "all" | "frequent" | "express";

export default function BusRoutesClient({ routes, buses }: BusRoutesClientProps) {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState("");
    const [expandedRoute, setExpandedRoute] = useState<string | null>(null);
    const [filter, setFilter] = useState<FilterType>("all");
    const [isRefreshing, setIsRefreshing] = useState(false);

    // Count buses per route for the meta badge
    const busCountPerRoute = useMemo(() => {
        const map: Record<string, number> = {};
        for (const bus of buses) {
            map[bus.routeId] = (map[bus.routeId] || 0) + 1;
        }
        return map;
    }, [buses]);

    // Search + filter
    const filteredRoutes = useMemo(() => {
        let result = [...routes];

        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            result = result.filter(
                (r) =>
                    r.routeName.toLowerCase().includes(q) ||
                    r.routeNumber.toLowerCase().includes(q) ||
                    r.description.toLowerCase().includes(q) ||
                    r.stops.some((s) => s.toLowerCase().includes(q))
            );
        }

        if (filter === "frequent") result = result.filter((r) => r.frequency <= 15);
        if (filter === "express") result = result.filter((r) => r.stops.length <= 5);

        return result;
    }, [routes, searchQuery, filter]);

    const handleRefresh = () => {
        setIsRefreshing(true);
        router.refresh();
        setTimeout(() => setIsRefreshing(false), 900);
    };

    const toggleExpand = (id: string) =>
        setExpandedRoute((prev) => (prev === id ? null : id));

    return (
        <div className="routes-page">
            {/* ── Header ─────────────────────────────────── */}
            <header className="routes-page-header">
                <button className="routes-back-btn" onClick={() => router.back()} aria-label="Go back">
                    <ArrowLeft size={18} />
                </button>

                <div className="routes-page-title-wrap">
                    <div className="routes-page-icon">
                        <MapPin size={18} />
                    </div>
                    <div>
                        <p className="routes-page-title">Bus Routes</p>
                        <p className="routes-page-subtitle">
                            {routes.length} active route{routes.length !== 1 ? "s" : ""}
                        </p>
                    </div>
                </div>

                <button
                    className={`routes-refresh-btn${isRefreshing ? " spinning" : ""}`}
                    onClick={handleRefresh}
                    aria-label="Refresh"
                >
                    <RefreshCw size={18} />
                </button>
            </header>

            {/* ── Toolbar ─────────────────────────────────── */}
            <div className="routes-toolbar">
                {/* Search */}
                <div className="routes-search-wrap">
                    <Search className="routes-search-icon" />
                    <input
                        className="routes-search-input"
                        type="text"
                        placeholder="Search routes, stops, or route numbers..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                {/* Filter chips */}
                <div className="routes-filter-group">
                    <Filter size={14} className="routes-filter-label" />
                    {(["all", "frequent", "express"] as FilterType[]).map((f) => (
                        <button
                            key={f}
                            className={`filter-chip${filter === f ? " active" : ""}`}
                            onClick={() => setFilter(f)}
                        >
                            {f === "all" ? "All" : f === "frequent" ? "≤15 min" : "Express"}
                        </button>
                    ))}
                </div>
            </div>

            {/* ── Route list ──────────────────────────────── */}
            <div className="routes-list">
                {filteredRoutes.length === 0 ? (
                    <div className="routes-empty">
                        <MapPin size={48} className="routes-empty-icon" />
                        <p className="routes-empty-title">No routes found</p>
                        <p className="routes-empty-subtitle">Try a different search or filter</p>
                    </div>
                ) : (
                    filteredRoutes.map((route) => {
                        const isExpanded = expandedRoute === route._id;
                        const busCount = busCountPerRoute[route._id] || 0;

                        return (
                            <div
                                key={route._id}
                                className={`route-row${isExpanded ? " expanded" : ""}`}
                            >
                                {/* ── Collapsed header ─────────────── */}
                                <div
                                    className="route-row-header"
                                    onClick={() => toggleExpand(route._id)}
                                >
                                    {/* Coloured route number badge */}
                                    <div
                                        className="route-badge"
                                        style={{
                                            background: route.color || "#6366f1",
                                            boxShadow: `0 4px 12px ${route.color || "#6366f1"}55`,
                                        }}
                                    >
                                        {route.routeNumber}
                                    </div>

                                    {/* Name + description */}
                                    <div className="route-row-info">
                                        <p className="route-row-name">{route.routeName}</p>
                                        <p className="route-row-desc">{route.description}</p>
                                    </div>

                                    {/* Meta badges */}
                                    <div className="route-row-meta">
                                        <span className="route-meta-badge">
                                            <Clock size={12} />
                                            Every {route.frequency} min
                                        </span>
                                        <span className="route-meta-badge">
                                            <Bus size={12} />
                                            {busCount} bus{busCount !== 1 ? "es" : ""}
                                        </span>
                                    </div>

                                    {/* Chevron */}
                                    <ChevronDown
                                        size={18}
                                        className={`route-chevron${isExpanded ? " open" : ""}`}
                                    />
                                </div>

                                {/* ── Expanded detail ───────────────── */}
                                {isExpanded && (
                                    <div className="route-detail">
                                        {/* Timings row */}
                                        <div className="route-detail-timings">
                                            <div className="route-detail-timing-item">
                                                <span className="route-detail-label">First departure</span>
                                                <span className="route-detail-value">{route.startTime}</span>
                                            </div>
                                            <div className="route-detail-timing-item">
                                                <span className="route-detail-label">Last departure</span>
                                                <span className="route-detail-value">{route.endTime}</span>
                                            </div>
                                            <div className="route-detail-timing-item">
                                                <span className="route-detail-label">Total stops</span>
                                                <span className="route-detail-value">{route.stops.length}</span>
                                            </div>
                                        </div>

                                        {/* Stop timeline */}
                                        {route.stops.length > 0 && (
                                            <>
                                                <p className="route-stops-section-label">Stops</p>
                                                <div className="route-timeline">
                                                    {route.stops.map((stop, idx) => {
                                                        const isTerminal = idx === 0 || idx === route.stops.length - 1;
                                                        const isLast = idx === route.stops.length - 1;
                                                        return (
                                                            <div key={idx} className="route-timeline-item">
                                                                <div className="route-timeline-spine">
                                                                    <div
                                                                        className={`route-timeline-dot${isTerminal ? " terminal" : ""}`}
                                                                        style={
                                                                            isTerminal
                                                                                ? { background: route.color || "#6366f1", borderColor: route.color || "#6366f1" }
                                                                                : undefined
                                                                        }
                                                                    />
                                                                    {!isLast && <div className="route-timeline-connector" />}
                                                                </div>
                                                                <p className={`route-timeline-stop${isTerminal ? " terminal" : ""}`}>
                                                                    {stop}
                                                                </p>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            </>
                                        )}
                                    </div>
                                )}
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
}
