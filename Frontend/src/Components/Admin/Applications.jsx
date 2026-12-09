import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Briefcase,
  Calendar,
  ChevronDown,
  Clock,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Filter,
  Mail,
  MapPin,
  MessageCircle,
  MoreVertical,
  Phone,
  Plus,
  RefreshCw,
  Save,
  Search,
  Trash2,
  User,
  Users,
  X,
  XCircle,
} from "lucide-react";

import "./Admin.css";
import { buildApiUrl } from "../../config/api";

const API_BASE = buildApiUrl("JobApplications");
const SAVED_FILTERS_STORAGE_KEY = "pirnav-applications-saved-filters";

const STATUS_CONFIG = {
  pending: { label: "Pending", color: "#b45309", bg: "#fff7d6", border: "rgba(245, 158, 11, 0.4)", icon: Clock },
  reviewed: { label: "Reviewed", color: "#2563eb", bg: "#e8f0ff", border: "rgba(37, 99, 235, 0.16)", icon: Eye },
  shortlisted: { label: "Shortlisted", color: "#15803d", bg: "#e9f8ee", border: "rgba(21, 128, 61, 0.14)", icon: Bookmark },
  rejected: { label: "Rejected", color: "#b42318", bg: "#feeceb", border: "rgba(180, 35, 24, 0.14)", icon: XCircle },
};

const STATUS_OPTIONS = ["pending", "reviewed", "shortlisted", "rejected"];
const POSITION_OPTIONS = [
  "Associate Software Engineer",
  "Senior Software Engineer",
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "HR Executive",
  "Intern",
];

const formatShortDate = (value) => {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getInitials = (name = "") => {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "A";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
};

const parseSkills = (value) => {
  if (Array.isArray(value)) {
    return value.map((skill) => String(skill).trim()).filter(Boolean);
  }
  if (typeof value === "string") {
    return value.split(",").map((skill) => skill.trim()).filter(Boolean);
  }
  return [];
};

const formatExperience = (value) => {
  if (value === null || value === undefined || value === "") {
    return "Not available from the application data.";
  }
  const numericValue = Number(value);
  if (!Number.isNaN(numericValue) && typeof value !== "string") {
    return `${numericValue} Year${numericValue === 1 ? "" : "s"}`;
  }
  if (!Number.isNaN(numericValue) && /^\d+(\.\d+)?$/.test(String(value).trim())) {
    return `${numericValue} Year${numericValue === 1 ? "" : "s"}`;
  }
  return String(value);
};

const matchesDateFilter = (value, filter) => {
  if (filter === "all") return true;
  if (!value) return false;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return false;
  const now = new Date();
  if (filter === "today") return date.toDateString() === now.toDateString();

  const start = new Date(now);
  if (filter === "week") {
    start.setDate(now.getDate() - 6);
  } else if (filter === "month") {
    start.setDate(1);
  } else {
    return true;
  }
  start.setHours(0, 0, 0, 0);
  return date >= start;
};

const loadSavedFilters = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(SAVED_FILTERS_STORAGE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const Applications = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("adminToken");
  const headers = useMemo(
    () => ({
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "ngrok-skip-browser-warning": "true",
    }),
    [token]
  );

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [statusCounts, setStatusCounts] = useState({
    all: 0,
    pending: 0,
    reviewed: 0,
    shortlisted: 0,
    rejected: 0,
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [positionFilter, setPositionFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [sortBy, setSortBy] = useState("AppliedDate");
  const [sortOrder, setSortOrder] = useState("desc");
  const [savedFilters, setSavedFilters] = useState(loadSavedFilters);
  const [showSavedFilters, setShowSavedFilters] = useState(false);
  const [showMoreFilters, setShowMoreFilters] = useState(false);

  const [selectedIds, setSelectedIds] = useState(new Set());
  const [drawerApp, setDrawerApp] = useState(null);
  const [drawerTab, setDrawerTab] = useState("overview");
  const [menu, setMenu] = useState(null);
  const [deleteTargets, setDeleteTargets] = useState([]);
  const [deleting, setDeleting] = useState(false);
  const [resumeLoadingId, setResumeLoadingId] = useState(null);
  const [toast, setToast] = useState(null);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const searchRef = useRef(null);

  const normalizeApplication = (a) => {
    const skills =
      parseSkills(a.skills || a.keySkills || a.mandatorySkills || []).length > 0
        ? parseSkills(a.skills || a.keySkills || a.mandatorySkills || [])
        : parseSkills([]);
    return {
      id: a.id,
      name: a.name || a.candidateName || "Unknown Candidate",
      email: a.email || "",
      phone: a.phone || a.PhoneNumber || "",
      location: a.location || a.CurrentLocation || "",
      jobTitle: a.jobTitle || a.position || a.role || "Position",
      status: String(a.status || "pending").toLowerCase(),
      appliedDate: a.appliedDate || a.appliedOn || a.createdAt || a.applicationDate || "",
      summary: a.summary || a.about || "",
      experience: a.experience !== undefined && a.experience !== null ? a.experience : a.TotalExperience,
      skills,
      resumeUrl: a.resumeUrl || a.cvUrl || a.resume || "",
      avatar: a.avatar || a.profileImage || null,
      ...("ResumeViewUrl" in a && { ResumeViewUrl: a.ResumeViewUrl }),
      ...("ResumeDownloadUrl" in a && { ResumeDownloadUrl: a.ResumeDownloadUrl }),
    };
  };

  const fetchApplicationsFiltered = useCallback(async () => {
    if (!token) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        pageNumber: String(page),
        pageSize: String(pageSize),
        sortBy,
        sortOrder,
      });
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (search) params.set("search", search);

      const listRes = await fetch(`${API_BASE}?${params}`, { headers });
      if (listRes.status === 401) {
        setError("Session expired. Please login again.");
        setLoading(false);
        return;
      }
      if (!listRes.ok) throw new Error("Failed to fetch applications");
      const listData = await listRes.json();
      const listRaw = Array.isArray(listData) ? listData : listData.data || [];
      setApplications(listRaw.map(normalizeApplication));
    } catch (err) {
      console.error("Fetch applications error:", err);
      setError(err.message || "Unable to load applications.");
    } finally {
      setLoading(false);
    }
  }, [token, headers, page, pageSize, statusFilter, search, sortBy, sortOrder]);

  const fetchCounts = useCallback(async () => {
    if (!token) return;
    try {
      const res = await fetch(`${API_BASE}/dashboard`, { headers });
      if (res.status === 401) return;
      if (!res.ok) throw new Error("Counts failed");
      const data = await res.json();
      setStatusCounts({
        all: data.total ?? data.all ?? 0,
        pending: data.pending ?? 0,
        reviewed: data.reviewed ?? 0,
        shortlisted: data.shortlisted ?? 0,
        rejected: data.rejected ?? 0,
      });
    } catch (err) {
      console.error("Fetch counts error:", err);
    }
  }, [token, headers]);

  useEffect(() => {
    if (!token) return;
    const ctrl = new AbortController();
    fetchApplicationsFiltered();
    fetchCounts();
    return () => ctrl.abort();
  }, [token, fetchApplicationsFiltered, fetchCounts]);

  const availablePositions = useMemo(() => {
    const set = new Set(POSITION_OPTIONS);
    applications.forEach((a) => { if (a.jobTitle) set.add(a.jobTitle); });
    return Array.from(set);
  }, [applications]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return applications.filter((a) => {
      const posMatch = positionFilter === "all" || a.jobTitle === positionFilter;
      if (!posMatch) return false;
      if (!term) return matchesDateFilter(a.appliedDate, dateFilter);
      const hay = [a.name, a.email, a.jobTitle].filter(Boolean).join(" ").toLowerCase();
      return hay.includes(term) && matchesDateFilter(a.appliedDate, dateFilter);
    });
  }, [applications, search, positionFilter, dateFilter]);

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page, pageSize]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageStart = filtered.length === 0 ? 0 : (page - 1) * pageSize + 1;
  const pageEnd = Math.min(page * pageSize, filtered.length);

  const allPageSelected =
    paginated.length > 0 && paginated.every((a) => selectedIds.has(a.id));

  const toggleSelection = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (allPageSelected) {
      paginated.forEach((a) => selectedIds.delete(a.id));
      setSelectedIds(new Set(selectedIds));
    } else {
      const next = new Set(selectedIds);
      paginated.forEach((a) => next.add(a.id));
      setSelectedIds(next);
    }
  };

  const clearSelection = () => {
    setSelectedIds(new Set());
  };

  const updateStatus = async (id, status) => {
    try {
      const res = await fetch(`${API_BASE}/${id}/status`, {
        method: "PUT",
        headers,
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Status update failed");
      setApplications((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status } : a))
      );
      if (drawerApp?.id === id) {
        setDrawerApp((prev) => (prev ? { ...prev, status } : null));
      }
      setToast({ type: "success", message: `Application marked as ${STATUS_CONFIG[status]?.label}.` });
      setTimeout(() => setToast(null), 3000);
    } catch (err) {
      console.error("Update status error:", err);
      setToast({ type: "error", message: "Failed to update status." });
      setTimeout(() => setToast(null), 3000);
    }
  };

  const bulkUpdateStatus = async (status) => {
    if (selectedIds.size === 0) return;
    await Promise.all(Array.from(selectedIds).map((id) => updateStatus(id, status)));
    clearSelection();
    setMenu(null);
    setToast({
      type: "success",
      message: `Updated ${selectedIds.size} application(s) to ${STATUS_CONFIG[status]?.label}.`,
    });
    setTimeout(() => setToast(null), 3000);
  };

  const handleDeleteSelected = () => {
    setDeleteTargets(Array.from(selectedIds));
  };

  const handleDeleteConfirm = async () => {
    setDeleting(true);
    try {
      await Promise.all(deleteTargets.map((id) =>
        fetch(`${API_BASE}/${id}`, { method: "DELETE", headers })
      ));
      setApplications((prev) => prev.filter((a) => !deleteTargets.includes(a.id)));
      setSelectedIds(new Set());
      setDeleteTargets([]);
      setToast({ type: "success", message: `Deleted ${deleteTargets.length} application(s).` });
      setTimeout(() => setToast(null), 3000);
    } catch (err) {
      console.error("Delete error:", err);
      setToast({ type: "error", message: "Failed to delete application(s)." });
      setTimeout(() => setToast(null), 3000);
    } finally {
      setDeleting(false);
    }
  };

  const cancelDeleteConfirm = () => {
    setDeleteTargets([]);
  };

  const openResume = async (id) => {
    setResumeLoadingId(id);
    try {
      const res = await fetch(`${API_BASE}/view/${id}`, { headers });
      if (!res.ok) throw new Error("Resume fetch failed");
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `resume-${id}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Resume error:", err);
      setToast({ type: "error", message: "Resume is not available right now." });
      setTimeout(() => setToast(null), 3000);
    } finally {
      setResumeLoadingId(null);
    }
  };

  const openDrawer = (app) => {
    setDrawerApp(app);
    setDrawerTab("overview");
    setMenu(null);
  };

  const closeDrawer = () => {
    setDrawerApp(null);
    setDrawerTab("overview");
    setMenu(null);
  };

  const dismissToast = () => setToast(null);

  const StatusBadge = ({ status, small = false }) => {
    const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.pending;
    const Icon = cfg.icon;
    return (
      <span
        className={`app-status-badge status ${status} ${small ? "app-status-small" : ""}`}
        style={{
          background: cfg.bg,
          color: cfg.color,
          borderColor: cfg.border,
        }}
      >
        <Icon size={small ? 11 : 12} aria-hidden="true" style={{ marginRight: small ? 4 : 6 }} />
        {cfg.label}
      </span>
    );
  };

  const Avatar = ({ name, size = 32 }) => (
    <div
      className="app-avatar"
      style={{
        width: size,
        height: size,
        fontSize: size === 32 ? 15 : 12,
      }}
      aria-hidden="true"
    >
      {getInitials(name)}
    </div>
  );

  const Pill = ({ children, active = false, onClick }) => (
    <button
      type="button"
      className={`app-filter-pill ${active ? "app-filter-pill-active" : ""}`}
      onClick={onClick}
      aria-pressed={active}
    >
      {children}
    </button>
  );

  const tabs = [
    { key: "overview", label: "Overview", icon: User },
    { key: "application", label: "Application", icon: FileText },
    { key: "notes", label: "Notes", icon: MessageCircle },
    { key: "activity", label: "Activity", icon: Calendar },
  ];

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    const onMouseDown = (e) => {
      if (!e.target.closest(".app-status-dropdown, [data-appmenu='true']")) {
        if (menu) setMenu(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onMouseDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onMouseDown);
    };
}, [menu]);

  const resetFilters = () => {
    setStatusFilter("all");
    setPositionFilter("all");
    setDateFilter("all");
    setSearch("");
    setSelectedIds(new Set());
    setPage(1);
    setSortBy("AppliedDate");
    setSortOrder("desc");
  };

  const handleSaveFilter = () => {
    const snapshot = {
      id: `${Date.now()}`,
      name: search
        ? `“${search}” ${statusFilter !== "all" ? STATUS_CONFIG[statusFilter].label : ""}`.trim()
        : `${statusFilter !== "all" ? STATUS_CONFIG[statusFilter].label : "All"} applications`,
      statusFilter,
      positionFilter,
      dateFilter,
      search,
      pageSize,
    };
    const next = [snapshot, ...savedFilters].slice(0, 20);
    setSavedFilters(next);
    localStorage.setItem(SAVED_FILTERS_STORAGE_KEY, JSON.stringify(next));
    setToast({ type: "success", message: "Filter saved." });
  };

  const deleteSavedFilter = (id) => {
    const next = savedFilters.filter((f) => f.id !== id);
    setSavedFilters(next);
    localStorage.setItem(SAVED_FILTERS_STORAGE_KEY, JSON.stringify(next));
  };

  const toastRender = toast ? (
    <div className={`app-toast app-toast-${toast.type} app-toast--show`}
      role="alert"
      aria-live="polite"
    >
      {toast.type === "success" ? (
        <span style={{ color: "#15803d", marginRight: 8 }} aria-hidden="true">✓</span>
      ) : toast.type === "error" ? (
        <span style={{ color: "#b42318", marginRight: 8 }} aria-hidden="true">✕</span>
      ) : (
        <span style={{ color: "#b45309", marginRight: 8 }} aria-hidden="true">!</span>
      )}
      <span>{toast.message}</span>
      <button type="button" className="app-toast-close" onClick={dismissToast} aria-label="Dismiss">
        <X size={12} />
      </button>
    </div>
  ) : null;

  return (
    <div className="applications-module">
      {toastRender}

      <div className="applications-header">
        <div className="applications-heading-group">
          <div className="applications-title-icon" aria-hidden="true">
            <Users size={24} />
          </div>
          <div>
            <h1>Applications</h1>
            <p>Manage and track all job applications in one place.</p>
          </div>
        </div>
        <div className="applications-header-actions">
          <div className="app-global-search">
            <Search size={14} aria-hidden="true" />
            <input
              type="text"
              placeholder="Search across applications..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              aria-label="Search across applications"
              ref={searchRef}
            />
            <kbd>Ctrl + K</kbd>
          </div>
        </div>
      </div>

      <div className="app-stats-grid">
        {STATUS_OPTIONS.map((status) => {
          const cfg = STATUS_CONFIG[status];
          const count = statusCounts[status];
          return (
            <div
              key={status}
              className={`app-stat-card app-stat-${status} ${statusFilter === status ? "app-stat-active" : ""}`}
              onClick={() => setStatusFilter(statusFilter === status ? "all" : status)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setStatusFilter(statusFilter === status ? "all" : status)}
            >
              <div className="app-stat-icon">
                <cfg.icon size={20} />
              </div>
              <div className="app-stat-body">
                <h2>{count}</h2>
                <p>{cfg.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {error && !loading ? (
        <div className="app-empty-state">
          <RefreshCw size={28} aria-hidden="true" />
          <h3>Unable to load applications</h3>
          <p>{error}</p>
          <button type="button" className="app-primary-btn" onClick={fetchApplicationsFiltered}>
            Try Again
          </button>
        </div>
      ) : null}

      <div className="app-chip-bar">
        <div className="app-chip-group">
          <Pill active={statusFilter === "all"} onClick={() => setStatusFilter("all")}>
            All Applications <span className="app-chip-count">{statusCounts.all}</span>
          </Pill>
          {STATUS_OPTIONS.map((status) => {
            const cfg = STATUS_CONFIG[status];
            return (
              <Pill key={status} active={statusFilter === status} onClick={() => setStatusFilter(statusFilter === status ? "all" : status)}>
                {cfg.label} <span className="app-chip-count">{statusCounts[status]}</span>
              </Pill>
            );
          })}
        </div>
        <div className="app-chip-actions">
          <button type="button" className="app-outline-btn" onClick={() => setShowSavedFilters(!showSavedFilters)}>
            <Save size={14} aria-hidden="true" />
            Saved Filters
          </button>
          <button type="button" className="app-primary-btn" onClick={() => setToast({ type: "info", message: "Import / Upload is not wired to an API yet." })}>
            <Plus size={14} aria-hidden="true" />
            Import / Upload
          </button>
        </div>
      </div>
      {/* @@PART_B@@ */}
      {showSavedFilters && (
        <div className="app-saved-filters-panel">
          <div className="app-panel-head">
            <h3>Saved Filters</h3>
            <button type="button" className="app-icon-btn" onClick={handleSaveFilter} aria-label="Save current filter">
              <Save size={14} aria-hidden="true" />
            </button>
          </div>
          {savedFilters.length === 0 ? (
            <p className="app-empty-text">No saved filters yet. Save your current filter above.</p>
          ) : (
            savedFilters.map((f) => (
              <div key={f.id} className="app-saved-filter-item">
                <div>
                  <strong>{f.name}</strong>
                  <p className="app-filter-details">
                    {f.statusFilter !== "all" ? STATUS_CONFIG[f.statusFilter].label : "All status"} ·{" "}
                    {f.positionFilter !== "all" ? f.positionFilter : "All positions"} ·{" "}
                    {f.dateFilter !== "all" ? f.dateFilter.charAt(0).toUpperCase() + f.dateFilter.slice(1) : "Any date"}
                    {f.search ? ` · Search: "${f.search}"` : ""}
                  </p>
                </div>
                <button type="button" className="app-icon-btn app-icon-btn--danger" onClick={() => deleteSavedFilter(f.id)} aria-label="Remove saved filter">
                  <X size={12} />
                </button>
              </div>
            ))
          )}
          <div className="app-panel-actions">
            <button type="button" className="app-secondary-btn" onClick={() => setShowSavedFilters(false)}>Close</button>
          </div>
        </div>
      )}

      <div className="app-toolbar">
        <div className="app-search-box">
          <Search size={14} aria-hidden="true" />
          <input
            type="text"
            placeholder="Search by candidate name, email, or position..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            aria-label="Search applications"
            ref={searchRef}
          />
        </div>
        <div className="app-select-wrap">
          <MapPin size={14} aria-hidden="true" className="app-select-icon" />
          <select value={positionFilter} onChange={(e) => { setPositionFilter(e.target.value); setPage(1); }} aria-label="Position filter">
            <option value="all">Position</option>
            {availablePositions.map((pos) => (
              <option key={pos} value={pos}>{pos}</option>
            ))}
          </select>
        </div>
        <div className="app-select-wrap">
          <FileText size={14} aria-hidden="true" className="app-select-icon" />
          <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }} aria-label="Status filter">
            <option value="all">Status</option>
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>{STATUS_CONFIG[status].label}</option>
            ))}
          </select>
        </div>
        <div className="app-select-wrap">
          <Calendar size={14} aria-hidden="true" className="app-select-icon" />
          <select value={dateFilter} onChange={(e) => { setDateFilter(e.target.value); setPage(1); }} aria-label="Applied date filter">
            <option value="all">Applied Date</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
        </div>
        <button type="button" className="app-outline-btn" onClick={() => setShowMoreFilters((p) => !p)}>
          <Filter size={14} aria-hidden="true" />
          More Filters
        </button>
        {showMoreFilters && (
          <div className="app-more-filters">
            <label className="app-filter-label">Sort by</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="app-mini-select">
              <option value="AppliedDate">Applied Date</option>
              <option value="Name">Candidate Name</option>
              <option value="Status">Status</option>
            </select>
            <label className="app-filter-label">Order</label>
            <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} className="app-mini-select">
              <option value="desc">Newest first</option>
              <option value="asc">Oldest first</option>
            </select>
            <button type="button" className="app-secondary-btn" onClick={resetFilters}>Reset</button>
          </div>
        )}
        <button type="button" className="app-outline-btn app-outline-btn--reset" onClick={handleSaveFilter}>
          <Save size={14} aria-hidden="true" />
          Save Filter
        </button>
      </div>
      {/* @@PART_C@@ */}
      {selectedIds.size > 0 && (
        <div className="app-bulk-bar">
          <div className="app-bulk-selection">
            <input
              type="checkbox"
              checked={allPageSelected}
              onChange={toggleSelectAll}
              aria-label="Select all"
            />
            <span>{selectedIds.size} selected</span>
          </div>
          <div className="app-bulk-actions">
            <button type="button" className="app-outline-btn" onClick={() => setMenu({ type: "bulk" })} data-appmenu="true">
              <RefreshCw size={14} aria-hidden="true" />
              Change Status <ChevronDown size={14} aria-hidden="true" />
            </button>
            <button type="button" className="app-outline-btn" onClick={() => {
              const email = Array.from(selectedIds).map((id) => applications.find((a) => a.id === id)?.email).filter(Boolean).join(",");
              if (email) window.location.href = `mailto:${email}?subject=Regarding your application`;
            }}>
              <Mail size={14} aria-hidden="true" />
              Send Message
            </button>
            <button type="button" className="app-outline-btn app-outline-btn--danger" onClick={() => {
              Array.from(selectedIds).forEach((id) => openResume(id));
            }}>
              <Download size={14} aria-hidden="true" />
              Download CVs
            </button>
            <button type="button" className="app-outline-btn app-outline-btn--danger" onClick={handleDeleteSelected}>
              <Trash2 size={14} aria-hidden="true" />
              Delete
            </button>
          </div>
        </div>
      )}
      {/* @@PART_C2@@ */}
      <div className="app-table-wrap">
        <table className="app-table" role="grid" aria-label="Applications list">
          <thead>
            <tr>
              <th style={{ width: 44 }}>
                <input type="checkbox" checked={allPageSelected} onChange={toggleSelectAll} aria-label="Select all on page" />
              </th>
              <th>Candidate</th>
              <th>Position</th>
              <th className="app-col-date">Applied On</th>
              <th className="app-col-status">Status</th>
              <th className="app-col-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((app) => {
              const rowSelected = selectedIds.has(app.id);
              return (
                <tr key={app.id} className={`app-table-row ${rowSelected ? "app-table-row--selected" : ""}`}>
                  <td className="app-cell-select">
                    <input type="checkbox" checked={rowSelected} onChange={() => toggleSelection(app.id)} aria-label={`Select ${app.name}`} />
                  </td>
                  <td className="app-cell-candidate">
                    <div className="app-candidate-info">
                      <Avatar name={app.name} size={32} />
                      <div>
                        <strong>{app.name}</strong>
                        <span className="app-candidate-email">{app.email}</span>
                      </div>
                    </div>
                  </td>
                  <td className="app-cell-position">{app.jobTitle}</td>
                  <td className="app-cell-date">
                    <span className="table-date">{formatShortDate(app.appliedDate)}</span>
                  </td>
                  <td className="app-cell-status">
                    <div className="app-status-cell-wrapper">
                      <StatusBadge status={app.status} />
                      <button
                        type="button"
                        className="app-table-icon-btn app-table-menu-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          setMenu({ type: "row", appId: app.id, anchor: e.currentTarget });
                        }}
                        aria-label={`Actions for ${app.name}`}
                        data-appmenu="true"
                      >
                        <MoreVertical size={14} />
                      </button>
                    </div>
                  </td>
                  <td className="app-cell-actions">
                    <button type="button" className="app-table-icon-btn app-table-view-btn" onClick={() => openDrawer(app)} aria-label={`View ${app.name}`}>
                      <Eye size={14} />
                    </button>
                    <button type="button" className="app-table-icon-btn app-table-mail-btn" onClick={() => window.location.href = `mailto:${app.email}?subject=Regarding your application`} aria-label={`Email ${app.name}`}>
                      <Mail size={14} />
                    </button>
                    <button type="button" className="app-table-icon-btn app-table-download-btn" onClick={() => openResume(app.id)} disabled={resumeLoadingId === app.id} aria-label={`Download CV for ${app.name}`}>
                      <Download size={14} />
                    </button>
                  </td>
                </tr>
              );
            })}
            {paginated.length === 0 && (
              <tr>
                <td colSpan={6} className="app-empty-row">
                  <div className="app-empty-state">
                    <Users size={40} aria-hidden="true" />
                    <h3>No applications found</h3>
                    <p>Try adjusting your search or filters.</p>
                    <button type="button" className="app-outline-btn app-outline-btn--reset" onClick={resetFilters}>
                      Reset filters
                    </button>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {/* @@PART_D@@ */}
      <div className="app-pagination-bar">
        <div className="app-pagination-info">Showing {pageStart} – {pageEnd} of {filtered.length} applications</div>
        <div className="app-pagination-controls">
          <button type="button" className="app-pagination-btn" disabled={page === 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>
            <ArrowLeft size={14} /> Prev
          </button>
          {[...Array(totalPages)].map((_, i) => {
            const p = i + 1;
            return (
              <button key={p} type="button" className={`app-pagination-btn ${page === p ? "app-pagination-btn--active" : ""}`} onClick={() => setPage(p)}>
                {p}
              </button>
            );
          })}
          <button type="button" className="app-pagination-btn" disabled={page === totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>
            Next <ArrowRight size={14} />
          </button>
        </div>
        <div className="app-rows-per-page">
          Rows per page{" "}
          <select value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); }}>
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
          </select>
        </div>
      </div>

      {menu && menu.type === "row" && (
        <div className="app-status-dropdown" data-appmenu="true">
          <div className="app-dropdown-item" onClick={() => { updateStatus(menu.appId, "reviewed"); setMenu(null); }}>
            <Eye size={12} className="app-dropdown-icon" /> Mark as Reviewed
          </div>
          <div className="app-dropdown-item" onClick={() => { updateStatus(menu.appId, "shortlisted"); setMenu(null); }}>
            <Bookmark size={12} className="app-dropdown-icon" /> Shortlist
          </div>
          <div className="app-dropdown-item app-dropdown-item--danger" onClick={() => { updateStatus(menu.appId, "rejected"); setMenu(null); }}>
            <XCircle size={12} className="app-dropdown-icon" /> Reject
          </div>
          <div className="app-dropdown-divider" />
          <div className="app-dropdown-item app-dropdown-item--action" onClick={() => { const cand = applications.find((a) => a.id === menu.appId); navigate("/admin/interviews", { state: { candidate: cand } }); setMenu(null); }}>
            <Briefcase size={12} className="app-dropdown-icon" /> Move to Interview
          </div>
        </div>
      )}

      {menu && menu.type === "bulk" && (
        <div className="app-status-dropdown app-status-dropdown--bulk" data-appmenu="true">
          {STATUS_OPTIONS.map((status) => {
            const Icon = STATUS_CONFIG[status].icon;
            return (
              <div key={status} className="app-dropdown-item" onClick={() => { bulkUpdateStatus(status); }}>
                <Icon size={12} className="app-dropdown-icon" /> {STATUS_CONFIG[status].label}
              </div>
            );
          })}
        </div>
      )}

      {deleteTargets.length > 0 && (
        <div className="app-modal-overlay" onClick={cancelDeleteConfirm}>
          <div className="app-modal app-modal--confirm" onClick={(e) => e.stopPropagation()}>
            <h3>Delete Application{(deleteTargets.length > 1 ? "s" : "")}</h3>
            <p>
              {deleteTargets.length === 1 ? `Delete application ${deleteTargets[0]}?` : `Delete ${deleteTargets.length} selected applications?`}
            </p>
            <div className="app-modal-actions">
              <button type="button" className="app-secondary-btn" onClick={cancelDeleteConfirm}>Cancel</button>
              <button type="button" className="app-danger-btn" disabled={deleting} onClick={handleDeleteConfirm}>
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
      {/* @@PART_E@@ */}
      {drawerApp && (
        <div className="app-drawer-overlay" onClick={closeDrawer}>
          <div className="app-drawer" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="app-drawer-close" onClick={closeDrawer} aria-label="Close candidate preview">
              <X size={20} />
            </button>
            <div className="app-drawer-header">
              <h2>Candidate Preview</h2>
              <p className="app-drawer-subtitle">{drawerApp.name} · {STATUS_CONFIG[drawerApp.status]?.label}</p>
            </div>
            <div className="app-drawer-tabs">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  className={`app-tab-btn ${drawerTab === tab.key ? "app-tab-btn--active" : ""}`}
                  onClick={() => setDrawerTab(tab.key)}
                >
                  <tab.icon size={14} aria-hidden="true" />
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="app-drawer-body">
              {drawerTab === "overview" && (
                <div className="app-tab-panel">
                  <div className="app-overview-grid">
                    <div className="app-overview-card">
                      <h4>Summary</h4>
                      <p className="app-summary-text">{drawerApp.summary || "No summary available from the application data."}</p>
                    </div>
                    <div className="app-overview-card">
                      <h4>Key Skills</h4>
                      <div className="app-key-skills">
                        {(drawerApp.skills && drawerApp.skills.length > 0 ? drawerApp.skills : ["Not available from the application data."]).map((skill, idx) => (
                          <span key={idx} className="app-skill-chip">{skill}</span>
                        ))}
                      </div>
                    </div>
                    <div className="app-overview-card">
                      <h4>Experience</h4>
                      <p>{formatExperience(drawerApp.experience)}</p>
                    </div>
                    <div className="app-overview-card">
                      <h4>Position</h4>
                      <p>{drawerApp.jobTitle}</p>
                    </div>
                    <div className="app-overview-card">
                      <h4>Applied On</h4>
                      <p>{formatShortDate(drawerApp.appliedDate)}</p>
                    </div>
                    <div className="app-overview-card">
                      <h4>Location</h4>
                      <p>{drawerApp.location || "Not available from the application data."}</p>
                    </div>
                    <div className="app-overview-card">
                      <h4>Contact</h4>
                      <div className="app-contact-info">
                        <a href={`mailto:${drawerApp.email}`}>{drawerApp.email || "Not available"}</a>
                        {drawerApp.phone && (
                          <a href={`tel:${drawerApp.phone}`}>{drawerApp.phone}</a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
      {/* @@PART_F@@ */}
              {drawerTab === "application" && (
                <div className="app-tab-panel">
                  <div className="app-overview-card">
                    <h4>Application</h4>
                    <p className="app-muted">
                      The application record is fetched from {API_BASE}. Resume:{" "}
                      {drawerApp.resumeUrl ? (
                        <a href={drawerApp.resumeUrl} target="_blank" rel="noopener noreferrer">Open file</a>
                      ) : (
                        <span>No resume URL recorded in the list API.</span>
                      )}
                    </p>
                    {drawerApp.ResumeViewUrl && (
                      <button type="button" className="app-primary-btn" onClick={() => openResume(drawerApp.id)}>
                        View Resume
                      </button>
                    )}
                  </div>
                </div>
              )}
              {drawerTab === "notes" && (
                <div className="app-tab-panel">
                  <div className="app-overview-card">
                    <h4>Notes</h4>
                    <p className="app-muted">
                      The current application list API does not return stored notes for candidates.
                    </p>
                  </div>
                </div>
              )}
              {drawerTab === "activity" && (
                <div className="app-tab-panel">
                  <div className="app-overview-card">
                    <h4>Activity</h4>
                    <p className="app-muted">
                      Activity history is not provided by the applications API, so no timeline data is available to display.
                    </p>
                  </div>
                </div>
              )}
            </div>
            <div className="app-drawer-footer">
              <div className="app-drawer-actions">
                <select value={drawerApp.status} onChange={(e) => updateStatus(drawerApp.id, e.target.value)} className="app-drawer-status-select">
                  {STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>{STATUS_CONFIG[status].label}</option>
                  ))}
                </select>
                <button type="button" className="app-outline-btn" onClick={() => {
                  window.location.href = `mailto:${drawerApp.email}?subject=Regarding your application`;
                }}>
                  Send Message
                </button>
              </div>
              <div className="app-drawer-secondary">
                <button type="button" className="app-outline-btn app-outline-btn--danger" onClick={() => openResume(drawerApp.id)}>
                  View Full Application
                </button>
                <button type="button" className="app-outline-btn app-outline-btn--danger app-outline-btn--secondary" onClick={() => openResume(drawerApp.id)}>
                  Download CV
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Applications;