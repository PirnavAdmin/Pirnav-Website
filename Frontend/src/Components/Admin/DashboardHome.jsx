import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  BarChart3,
  Briefcase,
  Calendar,
  ChevronDown,
  ChevronRight,
  Layers,
  Mail,
  MonitorPlay,
  PieChart,
  RefreshCw,
  Users,
  Zap,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./Admin.css";
import "./DashboardHome.css";
import { buildApiUrl } from "../../config/api";

const ADMIN_BASE_URL = buildApiUrl("Admin");

const RANGE_OPTIONS = [
  { id: 7, label: "Last 7 Days" },
  { id: 30, label: "Last 30 Days" },
  { id: 90, label: "Last 90 Days" },
];

const DISTRIBUTION_COLORS = {
  messages: "#0f766e",
  jobs: "#14b8a6",
  applications: "#f59e0b",
  demoLeads: "#8b5cf6",
};

const getStoredAdminName = () => {
  try {
    const cached = JSON.parse(localStorage.getItem("adminProfile") || "null");
    return cached?.username || cached?.Username || "Admin";
  } catch {
    return "Admin";
  }
};

const extractArrayPayload = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.items)) return payload.items;
  if (Array.isArray(payload?.data?.items)) return payload.data.items;
  return [];
};

const parseValidDate = (value) => {
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

const startOfLocalDay = (date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

const formatAxisDate = (date) =>
  date.toLocaleDateString("en-US", { month: "short", day: "2-digit" });

const formatActivityTimestamp = (value) => {
  const d = parseValidDate(value);
  if (!d) return "Recently";
  const datePart = d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
  });
  const timePart = d.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  return `${datePart}, ${timePart}`;
};

const buildActivitySeries = (events, rangeDays) => {
  const today = startOfLocalDay(new Date());
  const stepDays = rangeDays === 7 ? 1 : rangeDays === 30 ? 3 : 9;
  const bucketCount = rangeDays === 7 ? 7 : 10;

  const startDay = new Date(today);
  startDay.setDate(today.getDate() - (bucketCount - 1) * stepDays);

  const buckets = Array.from({ length: bucketCount }, (_, idx) => {
    const bucketEnd = new Date(startDay);
    bucketEnd.setDate(startDay.getDate() + idx * stepDays);
    const bucketStart = new Date(bucketEnd);
    bucketStart.setDate(bucketEnd.getDate() - (stepDays - 1));

    const isToday = idx === bucketCount - 1;
    return {
      idx,
      bucketStart,
      bucketEnd,
      isToday,
      shortLabel: formatAxisDate(bucketEnd),
      tooltipTitle: isToday
        ? "Today"
        : stepDays === 1
        ? formatAxisDate(bucketEnd)
        : `${formatAxisDate(bucketStart)} – ${formatAxisDate(bucketEnd)}`,
      count: 0,
    };
  });

  for (const ev of events) {
    const d = parseValidDate(ev.timestamp);
    if (!d) continue;
    const evDay = startOfLocalDay(d);
    if (evDay > today) continue;

    const firstStart = buckets[0].bucketStart;
    if (evDay < firstStart) continue;

    for (let i = 0; i < buckets.length; i++) {
      if (evDay >= buckets[i].bucketStart && evDay <= buckets[i].bucketEnd) {
        buckets[i].count += 1;
        break;
      }
    }
  }

  return buckets;
};

const buildSplineGeometry = (buckets) => {
  const width = 680;
  const height = 168;
  const padLeft = 32;
  const padRight = 20;
  const padTop = 28;
  const padBottom = 22;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const yBottom = padTop + plotH;

  const rawMax = Math.max(0, ...buckets.map((b) => b.count));
  const yMax = rawMax <= 10 ? 10 : Math.ceil(rawMax / 5) * 5;
  const tickCount = 5;
  const yTicks = Array.from({ length: tickCount + 1 }, (_, i) => {
    const val = Math.round((yMax / tickCount) * i);
    const y = yBottom - (val / yMax) * plotH;
    return { val, y };
  });

  const points = buckets.map((b, i) => {
    const x =
      buckets.length <= 1
        ? padLeft + plotW / 2
        : padLeft + (i / (buckets.length - 1)) * plotW;
    const y = yBottom - (Math.min(b.count, yMax) / yMax) * plotH;
    return { ...b, x, y };
  });

  if (points.length === 0) {
    return {
      width,
      height,
      padLeft,
      padRight,
      padTop,
      yBottom,
      yTicks,
      points,
      linePath: "",
      areaPath: "",
    };
  }

  let linePath = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];

    const clampY = (val) => Math.max(padTop, Math.min(yBottom, val));
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = clampY(p1.y + (p2.y - p0.y) / 6);
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = clampY(p2.y - (p3.y - p1.y) / 6);

    linePath += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(
      1
    )}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }

  const first = points[0];
  const last = points[points.length - 1];
  const areaPath = `${linePath} L ${last.x.toFixed(1)} ${yBottom.toFixed(
    1
  )} L ${first.x.toFixed(1)} ${yBottom.toFixed(1)} Z`;

  return {
    width,
    height,
    padLeft,
    padRight,
    padTop,
    yBottom,
    yTicks,
    points,
    linePath,
    areaPath,
  };
};

const DashboardHome = () => {
  const navigate = useNavigate();

  const [adminName, setAdminName] = useState(getStoredAdminName);
  const [rangeDays, setRangeDays] = useState(30);
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    messages: 0,
    jobs: 0,
    applications: 0,
    demoLeads: 0,
  });

  const [allMessages, setAllMessages] = useState([]);
  const [allApplications, setAllApplications] = useState([]);
  const [allDemos, setAllDemos] = useState([]);
  const [allJobs, setAllJobs] = useState([]);

  const [hoveredPointIdx, setHoveredPointIdx] = useState(null);
  const [activeDistKey, setActiveDistKey] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [failedMetrics, setFailedMetrics] = useState({
    messages: false,
    jobs: false,
    applications: false,
    demoLeads: false,
  });
  const [reloadTick, setReloadTick] = useState(0);

  const getHeaders = useCallback(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      navigate("/admin-login");
      return null;
    }
    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "ngrok-skip-browser-warning": "true",
    };
  }, [navigate]);

  useEffect(() => {
    const onProfileUpdated = (event) => {
      const next = event?.detail;
      if (next?.username || next?.Username) {
        setAdminName(next.username || next.Username);
      } else {
        setAdminName(getStoredAdminName());
      }
    };
    window.addEventListener("admin-profile-updated", onProfileUpdated);
    return () => window.removeEventListener("admin-profile-updated", onProfileUpdated);
  }, []);

  useEffect(() => {
    let active = true;

    const loadDashboard = async () => {
      const headers = getHeaders();
      if (!headers) return;

      setLoading(true);
      setLoadError("");
      const fetchJson = async (url) => {
        const res = await fetch(url, { headers });
        if (res.status === 401) {
          throw Object.assign(new Error("Unauthorized"), { isUnauthorized: true });
        }
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        return res.json();
      };

      try {
        const [
          summaryRes,
          recentMsgRes,
          recentAppRes,
          demoRes,
          contactRes,
          appsRes,
          jobsRes,
        ] = await Promise.allSettled([
          fetchJson(`${ADMIN_BASE_URL}/dashboard-summary`),
          fetchJson(`${ADMIN_BASE_URL}/recent-messages`),
          fetchJson(`${ADMIN_BASE_URL}/recent-applications`),
          fetchJson(buildApiUrl("Demo?page=1&pageSize=40")),
          fetchJson(buildApiUrl("Contact")),
          fetchJson(buildApiUrl("JobApplications?pageNumber=1&pageSize=60")),
          fetchJson(buildApiUrl("Jobs")),
        ]);

        if (!active) return;

        const results = [
          summaryRes,
          recentMsgRes,
          recentAppRes,
          demoRes,
          contactRes,
          appsRes,
          jobsRes,
        ];
        if (results.some((r) => r.status === "rejected" && r.reason?.isUnauthorized)) {
          navigate("/admin-login");
          return;
        }

        const summaryOk = summaryRes.status === "fulfilled";
        const demoOk = demoRes.status === "fulfilled";
        const summary = summaryOk ? summaryRes.value?.data || {} : {};
        const demoPayload = demoOk ? demoRes.value || {} : {};
        const demoCount = demoPayload?.summary?.newRequests ?? 0;

        setFailedMetrics({
          messages: !summaryOk,
          jobs: !summaryOk,
          applications: !summaryOk,
          demoLeads: !demoOk,
        });

        setStats({
          messages: summaryOk ? summary.unreadMessages ?? 0 : null,
          jobs: summaryOk ? summary.openPositions ?? 0 : null,
          applications: summaryOk ? summary.pendingReviews ?? 0 : null,
          demoLeads: demoOk ? demoCount : null,
        });

        const contactItems =
          contactRes.status === "fulfilled"
            ? extractArrayPayload(contactRes.value)
            : recentMsgRes.status === "fulfilled"
            ? extractArrayPayload(recentMsgRes.value)
            : [];
        const appItems =
          appsRes.status === "fulfilled"
            ? extractArrayPayload(appsRes.value)
            : recentAppRes.status === "fulfilled"
            ? extractArrayPayload(recentAppRes.value)
            : [];
        const demoItems = demoOk ? extractArrayPayload(demoPayload) : [];
        const jobItems =
          jobsRes.status === "fulfilled" ? extractArrayPayload(jobsRes.value) : [];

        setAllMessages(contactItems);
        setAllApplications(appItems);
        setAllDemos(demoItems);
        setAllJobs(jobItems);

        const failedCount = results.filter((r) => r.status === "rejected").length;
        if (failedCount === results.length) {
          setLoadError("Unable to load dashboard metrics. Please check your connection and try again.");
        } else if (!summaryOk || !demoOk) {
          setLoadError("Some dashboard metrics could not be loaded. Retry to refresh.");
        }
      } catch (err) {
        console.error("Dashboard load error:", err);
        if (active) {
          setLoadError("Unable to load dashboard metrics. Please try again.");
          setFailedMetrics({
            messages: true,
            jobs: true,
            applications: true,
            demoLeads: true,
          });
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadDashboard();
    return () => {
      active = false;
    };
  }, [getHeaders, navigate, reloadTick]);

  const statCards = useMemo(
    () => [
      {
        key: "messages",
        label: "Unread Messages",
        value: stats.messages,
        icon: Mail,
        tone: "sky",
        path: "/admin/messages",
      },
      {
        key: "jobs",
        label: stats.jobs === 1 ? "Open Position" : "Open Positions",
        value: stats.jobs,
        icon: Briefcase,
        tone: "mint",
        path: "/admin/jobs",
      },
      {
        key: "applications",
        label: "Pending Reviews",
        value: stats.applications,
        icon: Layers,
        tone: "amber",
        path: "/admin/applications",
      },
      {
        key: "demoLeads",
        label: "New Demo Leads",
        value: stats.demoLeads,
        icon: MonitorPlay,
        tone: "violet",
        path: "/admin/demo-leads",
      },
    ],
    [stats]
  );

  const quickActions = useMemo(
    () => [
      {
        label: "View Messages",
        icon: Mail,
        path: "/admin/messages",
      },
      {
        label: "Manage Jobs",
        icon: Briefcase,
        path: "/admin/jobs",
      },
      {
        label: "Review Applications",
        icon: Users,
        path: "/admin/applications",
      },
      {
        label: "Add Demo Lead",
        icon: MonitorPlay,
        path: "/admin/demo-leads",
      },
    ],
    []
  );

  // Build real dated event stream for Activity Overview chart
  const datedEvents = useMemo(() => {
    const list = [];
    for (const m of allMessages) {
      const ts = m.createdDate || m.CreatedDate || m.date || m.Date;
      if (ts) list.push({ type: "messages", timestamp: ts });
    }
    for (const a of allApplications) {
      const ts = a.appliedDate || a.AppliedDate || a.createdDate || a.CreatedDate;
      if (ts) list.push({ type: "applications", timestamp: ts });
    }
    for (const d of allDemos) {
      const ts = d.createdAt || d.CreatedAt;
      if (ts) list.push({ type: "demoLeads", timestamp: ts });
    }
    for (const j of allJobs) {
      const ts = j.createdDate || j.CreatedDate || j.createdAt || j.CreatedAt;
      if (ts) list.push({ type: "jobs", timestamp: ts });
    }
    return list;
  }, [allMessages, allApplications, allDemos, allJobs]);

  const activityBuckets = useMemo(
    () => buildActivitySeries(datedEvents, rangeDays),
    [datedEvents, rangeDays]
  );

  const chart = useMemo(() => buildSplineGeometry(activityBuckets), [activityBuckets]);

  const activePoint =
    chart.points.length > 0
      ? chart.points[
          hoveredPointIdx !== null && hoveredPointIdx < chart.points.length
            ? hoveredPointIdx
            : chart.points.length - 1
        ]
      : null;

  // Distribution donut math from real stats
  const distribution = useMemo(() => {
    const items = [
      {
        key: "messages",
        label: "Messages",
        value: stats.messages,
        color: DISTRIBUTION_COLORS.messages,
        path: "/admin/messages",
      },
      {
        key: "jobs",
        label: stats.jobs === 1 ? "Open Position" : "Open Positions",
        value: stats.jobs,
        color: DISTRIBUTION_COLORS.jobs,
        path: "/admin/jobs",
      },
      {
        key: "applications",
        label: "Pending Reviews",
        value: stats.applications,
        color: DISTRIBUTION_COLORS.applications,
        path: "/admin/applications",
      },
      {
        key: "demoLeads",
        label: "Demo Leads",
        value: stats.demoLeads,
        color: DISTRIBUTION_COLORS.demoLeads,
        path: "/admin/demo-leads",
      },
    ];

    const total = items.reduce((acc, item) => acc + item.value, 0);
    const radius = 70;
    const circumference = 2 * Math.PI * radius;
    const nonZeroCount = items.filter((item) => item.value > 0).length;
    const gap = nonZeroCount > 1 ? 4.5 : 0;

    let offset = 0;
    const segments = items.map((item) => {
      const ratio = total > 0 ? item.value / total : 0;
      const rawLength = ratio * circumference;
      const drawLength = item.value > 0 ? Math.max(2, rawLength - gap) : 0;
      const seg = {
        ...item,
        percent: total > 0 ? Math.round(ratio * 100) : 0,
        dashArray: `${drawLength} ${circumference}`,
        dashOffset: -offset,
      };
      offset += rawLength;
      return seg;
    });

    return { total, radius, circumference, segments };
  }, [stats]);

  const focusedSegment = useMemo(
    () => distribution.segments.find((s) => s.key === activeDistKey) || null,
    [distribution.segments, activeDistKey]
  );

  // Unified Recent Activity feed sorted newest-first
  const recentActivity = useMemo(() => {
    const entries = [];

    for (const msg of allMessages) {
      const ts = msg.createdDate || msg.CreatedDate || msg.date || msg.Date;
      const sender = msg.name || msg.Name || "Visitor";
      const preview =
        msg.subject || msg.Subject || msg.message || msg.Message || "Contact inquiry received";
      entries.push({
        id: `msg-${msg.id || msg.Id || `${sender}-${ts}`}`,
        type: "messages",
        title: `New message received from ${sender}`,
        subtitle: preview,
        timestamp: ts,
        ms: parseValidDate(ts)?.getTime() || 0,
        icon: Mail,
        path: "/admin/messages",
      });
    }

    for (const app of allApplications) {
      const ts = app.appliedDate || app.AppliedDate || app.createdDate || app.CreatedDate;
      const roleTitle = app.jobTitle || app.JobTitle || app.position || app.Position || "Role";
      const candidate = app.name || app.Name || "Candidate";
      const appStatus = app.status || app.Status || "Pending";
      entries.push({
        id: `app-${app.id || app.Id || `${candidate}-${ts}`}`,
        type: "applications",
        title: `Application ${String(appStatus).toLowerCase()} — ${roleTitle}`,
        subtitle: `${candidate} applied for ${roleTitle}`,
        timestamp: ts,
        ms: parseValidDate(ts)?.getTime() || 0,
        icon: Layers,
        path: "/admin/applications",
      });
    }

    for (const demo of allDemos) {
      const ts = demo.createdAt || demo.CreatedAt;
      const requester = demo.name || demo.Name || "Lead";
      const product = demo.productName || demo.ProductName || "PIRNAV Product";
      const company = demo.company || demo.Company;
      entries.push({
        id: `demo-${demo.id || demo.Id || `${requester}-${ts}`}`,
        type: "demoLeads",
        title: `New demo lead from ${requester}`,
        subtitle: company ? `${product} demo request (${company})` : `Product demo request for ${product}`,
        timestamp: ts,
        ms: parseValidDate(ts)?.getTime() || 0,
        icon: MonitorPlay,
        path: "/admin/demo-leads",
      });
    }

    const filtered = activeDistKey
      ? entries.filter((item) => item.type === activeDistKey)
      : entries;

    return filtered.sort((a, b) => b.ms - a.ms).slice(0, 3);
  }, [allMessages, allApplications, allDemos, activeDistKey]);

  const activeFilterPath = useMemo(() => {
    if (activeDistKey === "messages") return "/admin/messages";
    if (activeDistKey === "jobs") return "/admin/jobs";
    if (activeDistKey === "applications") return "/admin/applications";
    if (activeDistKey === "demoLeads") return "/admin/demo-leads";
    return "/admin/messages";
  }, [activeDistKey]);

  return (
    <div className="dashboard-wrapper admin-dash-page">
      {/* Welcome Banner Row */}
      <section className="admin-dash-welcome-row" aria-label="Dashboard overview">
        <div className="admin-dash-welcome-copy">
          <h1>
            Welcome Back, <span>{adminName}</span>{" "}
            <span className="admin-dash-wave" aria-hidden="true">
              👋
            </span>
          </h1>
          <p>Here&apos;s a quick overview of your platform.</p>
        </div>

        <label className="admin-dash-range-select">
          <Calendar size={15} className="admin-dash-range-icon" aria-hidden="true" />
          <select
            value={rangeDays}
            onChange={(e) => {
              setRangeDays(Number(e.target.value));
              setHoveredPointIdx(null);
            }}
            aria-label="Select dashboard timeframe"
          >
            {RANGE_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown size={15} className="admin-dash-range-caret" aria-hidden="true" />
        </label>
      </section>

      {loadError ? (
        <div className="admin-dash-error-banner" role="alert">
          <div className="admin-dash-error-copy">
            <AlertCircle size={17} aria-hidden="true" />
            <span>{loadError}</span>
          </div>
          <button
            type="button"
            className="admin-dash-retry-btn"
            onClick={() => setReloadTick((t) => t + 1)}
            disabled={loading}
          >
            <RefreshCw size={14} aria-hidden="true" />
            <span>Retry</span>
          </button>
        </div>
      ) : null}

      {/* Top 4 Pastel KPI Cards */}
      <section className="admin-dash-kpi-grid" aria-label="Platform metrics">
        {statCards.map((card) => {
          const Icon = card.icon;
          const isUnavailable = failedMetrics[card.key] || card.value === null;
          return (
            <button
              key={card.key}
              type="button"
              className={`admin-dash-kpi-card is-${card.tone}`}
              onClick={() => navigate(card.path)}
              aria-label={
                isUnavailable ? `${card.label}: unavailable` : `${card.label}: ${card.value}`
              }
            >
              <span className="admin-dash-kpi-icon" aria-hidden="true">
                <Icon size={23} />
              </span>

              <span className="admin-dash-kpi-body">
                <strong>{loading || isUnavailable ? "—" : card.value}</strong>
                <span>{card.label}</span>
              </span>

              <span className="admin-dash-kpi-arrow" aria-hidden="true">
                <ChevronRight size={15} />
              </span>
            </button>
          );
        })}
      </section>

      {/* Middle Row: Activity Overview + Quick Actions */}
      <section className="admin-dash-mid-grid">
        <article className="admin-dash-panel admin-dash-chart-panel">
          <div className="admin-dash-panel-head">
            <div className="admin-dash-panel-title">
              <BarChart3 size={18} className="admin-dash-title-icon" aria-hidden="true" />
              <h2>Activity Overview</h2>
            </div>

            <label className="admin-dash-mini-select">
              <select
                value={rangeDays}
                onChange={(e) => {
                  setRangeDays(Number(e.target.value));
                  setHoveredPointIdx(null);
                }}
                aria-label="Activity chart timeframe"
              >
                {RANGE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown size={14} aria-hidden="true" />
            </label>
          </div>

          <div
            className="admin-dash-spline-wrap"
            onMouseLeave={() => setHoveredPointIdx(null)}
          >
            <svg
              viewBox={`0 0 ${chart.width} ${chart.height}`}
              className="admin-dash-spline-svg"
              role="img"
              aria-label="Platform activity spline area chart"
            >
              <defs>
                <linearGradient id="pirnavActivityFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.34" />
                  <stop offset="75%" stopColor="#14b8a6" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#14b8a6" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Horizontal Gridlines & Y Labels */}
              {chart.yTicks.map((tick) => (
                <g key={tick.val}>
                  <line
                    x1={chart.padLeft}
                    y1={tick.y}
                    x2={chart.width - chart.padRight}
                    y2={tick.y}
                    className="admin-dash-grid-line"
                  />
                  <text
                    x={chart.padLeft - 10}
                    y={tick.y + 4}
                    textAnchor="end"
                    className="admin-dash-axis-label"
                  >
                    {tick.val}
                  </text>
                </g>
              ))}

              {/* Area Fill + Smooth Spline Stroke */}
              {chart.areaPath ? (
                <path d={chart.areaPath} fill="url(#pirnavActivityFill)" />
              ) : null}
              {chart.linePath ? (
                <path d={chart.linePath} className="admin-dash-spline-line" />
              ) : null}

              {/* Active Point Vertical Guide */}
              {activePoint ? (
                <line
                  x1={activePoint.x}
                  y1={chart.padTop}
                  x2={activePoint.x}
                  y2={chart.yBottom}
                  className="admin-dash-guide-line"
                />
              ) : null}

              {/* Data Nodes & Interactive Hit Columns */}
              {chart.points.map((pt, i) => {
                const isSelected = activePoint?.idx === pt.idx;
                const colW =
                  chart.points.length > 1
                    ? (chart.width - chart.padLeft - chart.padRight) / chart.points.length
                    : 60;
                const showXLabel =
                  chart.points.length <= 7 || i === 0 || i === chart.points.length - 1 || i % 2 === 1;

                return (
                  <g
                    key={pt.idx}
                    className="admin-dash-node-group"
                    onMouseEnter={() => setHoveredPointIdx(i)}
                    onClick={() => setHoveredPointIdx(i)}
                  >
                    <rect
                      x={pt.x - colW / 2}
                      y={chart.padTop - 8}
                      width={colW}
                      height={chart.yBottom - chart.padTop + 26}
                      fill="transparent"
                    />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 5.2 : 3.4}
                      className={`admin-dash-node ${isSelected ? "is-active" : ""}`}
                    />
                    {showXLabel ? (
                      <text
                        x={pt.x}
                        y={chart.yBottom + 16}
                        textAnchor="middle"
                        className={`admin-dash-axis-label ${isSelected ? "is-active" : ""}`}
                      >
                        {pt.shortLabel}
                      </text>
                    ) : null}
                  </g>
                );
              })}

              {/* Floating Dark-Teal Pill Tooltip */}
              {activePoint
                ? (() => {
                    const pillW = Math.max(108, activePoint.tooltipTitle.length * 6.5 + 24);
                    const pillH = 32;
                    const clampedX = Math.min(
                      chart.width - chart.padRight - pillW,
                      Math.max(chart.padLeft, activePoint.x - pillW / 2)
                    );
                    const pillY = Math.max(2, activePoint.y - pillH - 9);
                    const activityWord = activePoint.count === 1 ? "Activity" : "Activities";

                    return (
                      <g
                        transform={`translate(${clampedX}, ${pillY})`}
                        className="admin-dash-tooltip"
                        pointerEvents="none"
                      >
                        <rect width={pillW} height={pillH} rx="8" ry="8" />
                        <text x={pillW / 2} y="12.5" textAnchor="middle" className="tip-date">
                          {activePoint.tooltipTitle}
                        </text>
                        <text x={pillW / 2} y="25.5" textAnchor="middle" className="tip-val">
                          {activePoint.count} {activityWord}
                        </text>
                      </g>
                    );
                  })()
                : null}
            </svg>
          </div>
        </article>

        <article className="admin-dash-quick-panel">
          <div className="admin-dash-quick-head">
            <Zap size={18} className="admin-dash-quick-zap" aria-hidden="true" />
            <h2>Quick Actions</h2>
          </div>

          <div className="admin-dash-quick-grid">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.label}
                  type="button"
                  className="admin-dash-quick-tile"
                  onClick={() => navigate(action.path)}
                >
                  <span className="admin-dash-quick-icon" aria-hidden="true">
                    <Icon size={21} />
                  </span>
                  <span className="admin-dash-quick-label">{action.label}</span>
                </button>
              );
            })}
          </div>
        </article>
      </section>

      {/* Bottom Row: Overview Distribution + Recent Activity */}
      <section className="admin-dash-bottom-grid">
        <article className="admin-dash-panel">
          <div className="admin-dash-panel-head">
            <div className="admin-dash-panel-title">
              <PieChart size={18} className="admin-dash-title-icon" aria-hidden="true" />
              <h2>Overview Distribution</h2>
            </div>

            {activeDistKey ? (
              <button
                type="button"
                className="admin-dash-clear-filter"
                onClick={() => setActiveDistKey(null)}
              >
                Show All
              </button>
            ) : null}
          </div>

          <div className="admin-dash-dist-body">
            <div className="admin-dash-donut-wrap">
              <svg
                viewBox="0 0 180 180"
                className="admin-dash-donut-svg"
                role="img"
                aria-label={`Activity distribution across ${distribution.total} items`}
              >
                <circle
                  cx="90"
                  cy="90"
                  r={distribution.radius}
                  fill="none"
                  stroke="#eef3f7"
                  strokeWidth="17"
                />

                <g transform="rotate(-90 90 90)">
                  {distribution.segments.map((seg) => {
                    const isFocused = activeDistKey === seg.key;
                    const isDimmed = activeDistKey && activeDistKey !== seg.key;
                    return (
                      <circle
                        key={seg.key}
                        cx="90"
                        cy="90"
                        r={distribution.radius}
                        fill="none"
                        stroke={seg.color}
                        strokeWidth={isFocused ? 20 : 17}
                        strokeDasharray={seg.dashArray}
                        strokeDashoffset={seg.dashOffset}
                        style={{
                          opacity: isDimmed ? 0.35 : 1,
                          cursor: "pointer",
                          transition: "opacity 180ms ease, stroke-width 180ms ease",
                        }}
                        onClick={() =>
                          setActiveDistKey((prev) => (prev === seg.key ? null : seg.key))
                        }
                      />
                    );
                  })}
                </g>
              </svg>

              <button
                type="button"
                className="admin-dash-donut-center"
                onClick={() => setActiveDistKey(null)}
                title={focusedSegment ? "Reset distribution filter" : "Total tracked items"}
              >
                <strong>{focusedSegment ? focusedSegment.value : distribution.total}</strong>
                <span>
                  {focusedSegment ? focusedSegment.label : "Total Activities"}
                </span>
              </button>
            </div>

            <div className="admin-dash-legend-list">
              {distribution.segments.map((seg) => {
                const isSelected = activeDistKey === seg.key;
                return (
                  <button
                    key={seg.key}
                    type="button"
                    className={`admin-dash-legend-row ${isSelected ? "is-selected" : ""}`}
                    onClick={() =>
                      setActiveDistKey((prev) => (prev === seg.key ? null : seg.key))
                    }
                  >
                    <span
                      className="admin-dash-legend-dot"
                      style={{ backgroundColor: seg.color }}
                      aria-hidden="true"
                    />
                    <span className="admin-dash-legend-label">{seg.label}</span>
                    <strong className="admin-dash-legend-val">{seg.value}</strong>
                  </button>
                );
              })}
            </div>
          </div>
        </article>

        <article className="admin-dash-panel">
          <div className="admin-dash-panel-head">
            <div className="admin-dash-panel-title">
              <Activity size={18} className="admin-dash-title-icon" aria-hidden="true" />
              <h2>Recent Activity</h2>
            </div>

            <button
              type="button"
              className="admin-dash-view-all"
              onClick={() => navigate(activeFilterPath)}
            >
              <span>View All</span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>

          {recentActivity.length === 0 ? (
            <div className="admin-dash-empty-feed">
              <p>
                {loading
                  ? "Loading recent platform activity..."
                  : "No recent activity found for the selected filter."}
              </p>
            </div>
          ) : (
            <div className="admin-dash-feed-list">
              {recentActivity.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="admin-dash-feed-item"
                    onClick={() => navigate(item.path)}
                  >
                    <span className="admin-dash-feed-rail" aria-hidden="true">
                      <span className={`admin-dash-feed-dot is-${item.type}`} />
                    </span>

                    <span className={`admin-dash-feed-icon is-${item.type}`} aria-hidden="true">
                      <Icon size={17} />
                    </span>

                    <span className="admin-dash-feed-copy">
                      <strong>{item.title}</strong>
                      <small>{item.subtitle}</small>
                    </span>

                    <span className="admin-dash-feed-time">
                      {formatActivityTimestamp(item.timestamp)}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </article>
      </section>
    </div>
  );
};

export default DashboardHome;
