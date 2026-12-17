import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useModalFocus } from "../../hooks/useModalFocus";
import {
  Briefcase,
  Building2,
  Calendar,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Filter,
  Layers,
  Mail,
  MoreHorizontal,
  Phone,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Send,
  Trash2,
  UserCheck,
  Video,
  X,
  XCircle,
} from "lucide-react";
import "./Admin.css";
import "./Interviews.css";
import { buildApiUrl } from "../../config/api";

const INTERVIEW_API = buildApiUrl("Interview");
const APPLICATIONS_API = buildApiUrl("JobApplications");
const MANAGER_API = buildApiUrl("Managers");

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const STATUS_META = {
  Scheduled: { label: "Scheduled", dotColor: "#0b7c8f", tone: "scheduled" },
  Completed: { label: "Completed", dotColor: "#16a34a", tone: "completed" },
  Rescheduled: { label: "Rescheduled", dotColor: "#d97706", tone: "rescheduled" },
  Cancelled: { label: "Cancelled", dotColor: "#dc2626", tone: "cancelled" },
};

const initialForm = {
  candidateId: "",
  interviewDate: "",
  interviewTime: "",
  managerId: "",
  mode: "Online",
  meetingLink: "",
  notes: "",
};

const pad2 = (n) => String(n).padStart(2, "0");

const toLocalDateKey = (value) => {
  if (!value) return "";
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value)) {
    return value.slice(0, 10);
  }
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
};

const parseInterviewDateObj = (interview) => {
  const raw = interview.scheduledAt || interview.interviewDate;
  if (!raw) return null;
  const d = new Date(raw);
  return Number.isNaN(d.getTime()) ? null : d;
};

const getInterviewSortTime = (interview) => {
  const dateValue =
    interview.scheduledAt ||
    interview.interviewDate ||
    interview.updatedAt ||
    interview.createdAt;
  const ts = dateValue ? new Date(dateValue).getTime() : 0;
  return !Number.isNaN(ts) && ts > 0 ? ts : Number(interview.id) || 0;
};

const sortInterviewsByUpcoming = (items = []) =>
  [...items].sort((a, b) => getInterviewSortTime(b) - getInterviewSortTime(a));

const normalizeStatus = (status) => {
  const lower = String(status || "scheduled").trim().toLowerCase();
  if (lower === "completed") return "Completed";
  if (lower === "rescheduled") return "Rescheduled";
  if (lower === "cancelled" || lower === "canceled") return "Cancelled";
  return "Scheduled";
};

const normalizeMode = (mode) => {
  const lower = String(mode || "online").trim().toLowerCase();
  if (lower === "offline" || lower === "office" || lower === "in-person") return "Offline";
  if (lower === "phone") return "Phone";
  return "Online";
};

const getInitials = (name = "") => {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "IN";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const formatTimeSlot = (interview) => {
  let hours = null;
  let minutes = null;

  if (interview.interviewTime) {
    const [h, m] = String(interview.interviewTime).split(":");
    const parsedH = Number(h);
    const parsedM = Number(m);
    if (!Number.isNaN(parsedH) && !Number.isNaN(parsedM)) {
      hours = parsedH;
      minutes = parsedM;
    }
  }

  if (hours === null && interview.scheduledAt) {
    const d = new Date(interview.scheduledAt);
    if (!Number.isNaN(d.getTime())) {
      hours = d.getHours();
      minutes = d.getMinutes();
    }
  }

  if (hours === null) return "Time TBD";

  const start = new Date(2000, 0, 1, hours, minutes);
  const end = new Date(start.getTime() + 30 * 60 * 1000);
  const fmt = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  return `${fmt.format(start)} – ${fmt.format(end)}`;
};

const formatDetailDate = (interview) => {
  const d = parseInterviewDateObj(interview);
  if (!d) return "Date TBD";
  const weekday = d.toLocaleDateString("en-US", { weekday: "short" });
  const day = pad2(d.getDate());
  const month = d.toLocaleDateString("en-US", { month: "short" });
  const year = d.getFullYear();
  return `${weekday}, ${day} ${month} ${year}`;
};

const getDateBadgeParts = (interview) => {
  const d = parseInterviewDateObj(interview);
  if (!d) return { dayName: "--", dayNum: "--", monthName: "---" };
  return {
    dayName: d.toLocaleDateString("en-US", { weekday: "short" }),
    dayNum: pad2(d.getDate()),
    monthName: d.toLocaleDateString("en-US", { month: "short" }),
  };
};

const detectPlatformLabel = (mode, meetingLink) => {
  const normalized = normalizeMode(mode);
  if (normalized === "Offline") return "Office (In-Person)";
  if (normalized === "Phone") return "Phone Call";
  const link = String(meetingLink || "").toLowerCase();
  if (link.includes("meet.google")) return "Online (Google Meet)";
  if (link.includes("zoom.us")) return "Online (Zoom)";
  if (link.includes("teams.microsoft")) return "Online (MS Teams)";
  return "Online";
};

const isValidHttpUrl = (value) => /^https?:\/\//i.test(String(value || "").trim());

const QUICK_TIME_SLOTS = (() => {
  const slots = [];
  for (let mins = 8 * 60 + 30; mins <= 20 * 60 + 30; mins += 15) {
    const h24 = Math.floor(mins / 60);
    const m = mins % 60;
    const period = h24 >= 12 ? "PM" : "AM";
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    slots.push({
      value: `${pad2(h24)}:${pad2(m)}`,
      label: `${pad2(h12)}:${pad2(m)} ${period}`,
    });
  }
  return slots;
})();

const formatTimeValue12h = (val24) => {
  if (!val24 || !/^\d{1,2}:\d{2}/.test(String(val24))) return "";
  const [hRaw, mRaw] = String(val24).split(":");
  const h24 = Number(hRaw);
  const m = Number(mRaw);
  if (Number.isNaN(h24) || Number.isNaN(m)) return "";
  const period = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${pad2(h12)}:${pad2(m)} ${period}`;
};

const parse24hParts = (val24) => {
  if (val24 && /^\d{1,2}:\d{2}/.test(String(val24))) {
    const [hRaw, mRaw] = String(val24).split(":");
    const h24 = Math.max(0, Math.min(23, Number(hRaw) || 0));
    const m = Math.max(0, Math.min(59, Number(mRaw) || 0));
    return {
      hour12: String(h24 % 12 === 0 ? 12 : h24 % 12),
      minute: pad2(m),
      period: h24 >= 12 ? "PM" : "AM",
    };
  }
  return { hour12: "10", minute: "00", period: "AM" };
};

const isPastInterviewDateTime = (dateKey, timeValue) => {
  if (!dateKey || !timeValue) return false;
  const [year, month, day] = String(dateKey).split("-").map(Number);
  const [hours, minutes] = String(timeValue).split(":").map(Number);
  if (!year || !month || !day || Number.isNaN(hours) || Number.isNaN(minutes)) {
    return false;
  }
  const scheduled = new Date(year, month - 1, day, hours, minutes, 0, 0);
  return scheduled.getTime() <= Date.now();
};

const InterviewTimePicker = ({ value, onChange, labelledBy, selectedDate }) => {
  const [open, setOpen] = useState(false);
  const [customParts, setCustomParts] = useState(() => parse24hParts(value));
  const containerRef = useRef(null);

  const togglePopover = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next) setCustomParts(parse24hParts(value));
      return next;
    });
  };

  useEffect(() => {
    if (!open) return undefined;
    const handleOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const handleEsc = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [open]);

  const applyCustomTime = () => {
    let h24 = Number(customParts.hour12) % 12;
    if (customParts.period === "PM") h24 += 12;
    onChange(`${pad2(h24)}:${pad2(Number(customParts.minute) || 0)}`);
    setOpen(false);
  };

  const formattedDisplay = formatTimeValue12h(value);

  return (
    <div className="admin-int-time-picker" ref={containerRef}>
      <button
        type="button"
        className={`admin-int-time-trigger ${open ? "is-open" : ""} ${
          formattedDisplay ? "has-value" : ""
        }`}
        onClick={togglePopover}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-labelledby={labelledBy}
      >
        <span className="admin-int-time-trigger-left">
          <Clock size={15} aria-hidden="true" />
          <span>{formattedDisplay || "Select interview time"}</span>
        </span>
        <ChevronDown size={15} className="admin-int-time-chevron" aria-hidden="true" />
      </button>

      {open ? (
        <div
          className="admin-int-time-popover"
          role="dialog"
          aria-label="Choose interview time"
        >
          <div className="admin-int-time-popover-head">
            <span>Quick Time Slots</span>
            <button
              type="button"
              className="admin-int-time-clear"
              onClick={() => {
                onChange("");
                setOpen(false);
              }}
            >
              Clear
            </button>
          </div>

          <div className="admin-int-time-slots" role="listbox" aria-label="Interview time slots">
            {QUICK_TIME_SLOTS.map((slot) => {
              const selected = value?.slice(0, 5) === slot.value;
              const isPastSlot = Boolean(selectedDate) && isPastInterviewDateTime(selectedDate, slot.value);
              return (
                <button
                  key={slot.value}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  disabled={isPastSlot}
                  title={isPastSlot ? "This time has already passed" : undefined}
                  className={`admin-int-time-slot ${selected ? "is-selected" : ""}`}
                  onClick={() => {
                    onChange(slot.value);
                    setOpen(false);
                  }}
                >
                  {slot.label}
                </button>
              );
            })}
          </div>

          <div className="admin-int-time-custom">
            <span className="admin-int-time-custom-label">Custom</span>
            <div className="admin-int-time-custom-controls">
              <select
                aria-label="Custom hour"
                value={customParts.hour12}
                onChange={(e) => setCustomParts((p) => ({ ...p, hour12: e.target.value }))}
              >
                {Array.from({ length: 12 }, (_, idx) => String(idx + 1)).map((h) => (
                  <option key={h} value={h}>
                    {pad2(Number(h))}
                  </option>
                ))}
              </select>
              <span className="admin-int-time-colon">:</span>
              <select
                aria-label="Custom minute"
                value={customParts.minute}
                onChange={(e) => setCustomParts((p) => ({ ...p, minute: e.target.value }))}
              >
                {Array.from({ length: 60 }, (_, idx) => pad2(idx)).map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
              <div className="admin-int-time-ampm" role="group" aria-label="AM or PM">
                {["AM", "PM"].map((period) => (
                  <button
                    key={period}
                    type="button"
                    className={customParts.period === period ? "is-active" : ""}
                    onClick={() => setCustomParts((p) => ({ ...p, period }))}
                  >
                    {period}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="admin-int-time-apply"
                onClick={applyCustomTime}
              >
                Set
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

const extractApiErrorMessage = (rawText) => {
  if (!rawText) return "Unable to save interview.";
  try {
    const parsed = JSON.parse(rawText);
    if (parsed?.errors && typeof parsed.errors === "object") {
      const firstList = Object.values(parsed.errors).flat().filter(Boolean);
      if (firstList.length > 0) return String(firstList[0]);
    }
    if (parsed?.message) return String(parsed.message);
    if (parsed?.title) return String(parsed.title);
  } catch {
    // Plain text response
  }
  return String(rawText);
};

const buildCalendarCells = (year, month) => {
  const firstDayOfMonth = new Date(year, month, 1);
  const startWeekday = firstDayOfMonth.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();

  const cells = [];

  for (let i = startWeekday - 1; i >= 0; i--) {
    const day = prevMonthDays - i;
    const d = new Date(year, month - 1, day);
    cells.push({
      key: toLocalDateKey(d),
      day,
      isOutside: true,
    });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const d = new Date(year, month, day);
    cells.push({
      key: toLocalDateKey(d),
      day,
      isOutside: false,
    });
  }

  const totalCells = cells.length <= 35 ? 35 : 42;
  let nextDay = 1;
  while (cells.length < totalCells) {
    const d = new Date(year, month + 1, nextDay);
    cells.push({
      key: toLocalDateKey(d),
      day: nextDay,
      isOutside: true,
    });
    nextDay += 1;
  }

  return cells;
};

const Interviews = () => {
  const navigate = useNavigate();
  const menuRef = useRef(null);

  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [shortlistedCandidates, setShortlistedCandidates] = useState([]);
  const [managers, setManagers] = useState([]);

  // Calendar & Filter States
  const now = new Date();
  const [calendarMonth, setCalendarMonth] = useState({
    year: now.getFullYear(),
    month: now.getMonth(),
  });
  const [selectedDateKey, setSelectedDateKey] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // Staged filters (left column) + applied filters
  const [draftFilters, setDraftFilters] = useState({
    position: "all",
    status: "all",
    mode: "all",
  });
  const [appliedFilters, setAppliedFilters] = useState({
    position: "all",
    status: "all",
    mode: "all",
  });

  // Selected card & right-panel action states
  const [selectedId, setSelectedId] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [actionBusy, setActionBusy] = useState("");
  const [notice, setNotice] = useState(null);

  // Modals: Schedule/Reschedule, Cancel, Delete
  const [modalOpen, setModalOpen] = useState(false);
  const [editingInterview, setEditingInterview] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [modalError, setModalError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!modalOpen) return undefined;
    const handleEscape = (e) => {
      if (e.key === "Escape" && !saving) {
        setModalOpen(false);
        setModalError("");
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [modalOpen, saving]);
  const [cancelTarget, setCancelTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const scheduleModalRef = useRef(null);
  const cancelModalRef = useRef(null);
  const cancelKeepBtnRef = useRef(null);
  const deleteModalRef = useRef(null);
  const deleteCancelRef = useRef(null);

  useModalFocus({
    isOpen: modalOpen,
    onClose: () => {
      if (!saving) setModalOpen(false);
    },
    modalRef: scheduleModalRef,
    disableEscape: saving,
  });

  useModalFocus({
    isOpen: Boolean(cancelTarget),
    onClose: () => setCancelTarget(null),
    modalRef: cancelModalRef,
    initialFocusRef: cancelKeepBtnRef,
  });

  useModalFocus({
    isOpen: Boolean(deleteTarget),
    onClose: () => setDeleteTarget(null),
    modalRef: deleteModalRef,
    initialFocusRef: deleteCancelRef,
  });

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

  const fetchAllData = useCallback(async () => {
    const headers = getHeaders();
    if (!headers) return;

    try {
      setLoading(true);
      const [intRes, appRes, mgrRes] = await Promise.allSettled([
        fetch(INTERVIEW_API, { headers }),
        fetch(`${APPLICATIONS_API}?status=Shortlisted&pageNumber=1&pageSize=100`, { headers }),
        fetch(MANAGER_API, { headers }),
      ]);

      if (intRes.status === "fulfilled") {
        if (intRes.value.status === 401) {
          navigate("/admin-login");
          return;
        }
        if (!intRes.value.ok) {
          throw new Error(`HTTP ${intRes.value.status}`);
        }
        const raw = await intRes.value.json().catch(() => []);
        const list = Array.isArray(raw) ? raw : raw?.data || [];
        setInterviews(sortInterviewsByUpcoming(list));
      }

      if (appRes.status === "fulfilled" && appRes.value.ok) {
        const rawApps = await appRes.value.json().catch(() => []);
        const appList = Array.isArray(rawApps) ? rawApps : rawApps?.data || [];
        setShortlistedCandidates(
          appList.filter((item) => String(item.status || "").toLowerCase() === "shortlisted")
        );
      }

      if (mgrRes.status === "fulfilled" && mgrRes.value.ok) {
        const rawMgrs = await mgrRes.value.json().catch(() => []);
        const mgrList = Array.isArray(rawMgrs)
          ? rawMgrs
          : rawMgrs?.data || rawMgrs?.managers || [];
        setManagers(
          mgrList.map((m) => ({
            id: m.id,
            name: m.name,
            email: m.email,
          }))
        );
      }
    } catch (err) {
      console.error("Interviews load error:", err);
      setNotice({ type: "error", message: "Unable to load interviews. Please try again." });
    } finally {
      setLoading(false);
    }
  }, [getHeaders, navigate]);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const hadOverlayOpenRef = useRef(false);

  // Ensure the page never stays tucked under the fixed top navbar after closing any modal
  useEffect(() => {
    const anyOpen = Boolean(modalOpen || cancelTarget || deleteTarget);
    if (hadOverlayOpenRef.current && !anyOpen) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    hadOverlayOpenRef.current = anyOpen;
  }, [modalOpen, cancelTarget, deleteTarget]);

  // Auto-dismiss transient toast and keep header/toast visible
  useEffect(() => {
    if (!notice) return undefined;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const timer = setTimeout(() => setNotice(null), 4200);
    return () => clearTimeout(timer);
  }, [notice]);

  // Dynamic KPI summary counts
  const statusCounts = useMemo(() => {
    const counts = { Scheduled: 0, Completed: 0, Rescheduled: 0, Cancelled: 0 };
    for (const item of interviews) {
      const s = normalizeStatus(item.status);
      counts[s] = (counts[s] || 0) + 1;
    }
    return counts;
  }, [interviews]);

  // Dynamic positions list from existing interviews
  const availablePositions = useMemo(() => {
    const set = new Set();
    for (const item of interviews) {
      if (item.jobTitle) set.add(item.jobTitle);
    }
    return [...set].sort((a, b) => a.localeCompare(b));
  }, [interviews]);

  // Map dateKey -> status list for calendar dots
  const dateStatusMap = useMemo(() => {
    const map = new Map();
    for (const item of interviews) {
      const key = toLocalDateKey(item.scheduledAt || item.interviewDate);
      if (!key) continue;
      if (!map.has(key)) map.set(key, []);
      const status = normalizeStatus(item.status);
      const list = map.get(key);
      if (!list.includes(status) && list.length < 3) {
        list.push(status);
      }
    }
    return map;
  }, [interviews]);

  const calendarCells = useMemo(
    () => buildCalendarCells(calendarMonth.year, calendarMonth.month),
    [calendarMonth]
  );

  const monthHeading = useMemo(
    () =>
      new Date(calendarMonth.year, calendarMonth.month, 1).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      }),
    [calendarMonth]
  );

  // Filtered Interview List
  const filteredInterviews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return interviews.filter((item) => {
      if (selectedDateKey) {
        const key = toLocalDateKey(item.scheduledAt || item.interviewDate);
        if (key !== selectedDateKey) return false;
      }

      if (appliedFilters.position !== "all" && item.jobTitle !== appliedFilters.position) {
        return false;
      }

      if (
        appliedFilters.status !== "all" &&
        normalizeStatus(item.status) !== appliedFilters.status
      ) {
        return false;
      }

      if (appliedFilters.mode !== "all" && normalizeMode(item.mode) !== appliedFilters.mode) {
        return false;
      }

      if (q) {
        const hay = `${item.candidateName || ""} ${item.jobTitle || ""} ${item.email || ""} ${
          item.interviewer || ""
        }`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });
  }, [interviews, selectedDateKey, appliedFilters, searchQuery]);

  // Exclude candidates who already have an active (non-cancelled) interview
  const unscheduledShortlistedCandidates = useMemo(() => {
    const scheduledAppIds = new Set();
    for (const item of interviews) {
      if (normalizeStatus(item.status) !== "Cancelled" && item.applicationId) {
        scheduledAppIds.add(Number(item.applicationId));
      }
    }
    return shortlistedCandidates.filter((c) => !scheduledAppIds.has(Number(c.id)));
  }, [interviews, shortlistedCandidates]);

  // Keep selected interview synced to filtered list
  const selectedInterview = useMemo(() => {
    if (filteredInterviews.length === 0) return null;
    const match = filteredInterviews.find((i) => i.id === selectedId);
    return match || filteredInterviews[0];
  }, [filteredInterviews, selectedId]);

  const todayKey = toLocalDateKey(new Date());

  const handleShiftMonth = (delta) => {
    setCalendarMonth((prev) => {
      const next = new Date(prev.year, prev.month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  };

  const handleKpiToggle = (statusKey) => {
    const nextStatus = appliedFilters.status === statusKey ? "all" : statusKey;
    setDraftFilters((prev) => ({ ...prev, status: nextStatus }));
    setAppliedFilters((prev) => ({ ...prev, status: nextStatus }));
  };

  const handleFilterChange = (key, value) => {
    setDraftFilters((prev) => ({ ...prev, [key]: value }));
    setAppliedFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    const cleared = { position: "all", status: "all", mode: "all" };
    setDraftFilters(cleared);
    setAppliedFilters(cleared);
    setSelectedDateKey("");
    setSearchQuery("");
  };

  const openScheduleModal = () => {
    setEditingInterview(null);
    setModalError("");
    setForm({
      ...initialForm,
      interviewDate: selectedDateKey || toLocalDateKey(new Date()),
    });
    setModalOpen(true);
  };

  const openRescheduleModal = (interview) => {
    const matchedManager =
      interview.managerId ||
      managers.find(
        (m) =>
          m.name &&
          interview.interviewer &&
          m.name.toLowerCase() === interview.interviewer.toLowerCase()
      )?.id ||
      "";

    let timeVal = "";
    if (interview.interviewTime) {
      timeVal = String(interview.interviewTime).slice(0, 5);
    } else if (interview.scheduledAt) {
      const d = new Date(interview.scheduledAt);
      if (!Number.isNaN(d.getTime())) {
        timeVal = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
      }
    }

    setEditingInterview(interview);
    setModalError("");
    setForm({
      candidateId: String(interview.applicationId ?? ""),
      interviewDate: toLocalDateKey(interview.scheduledAt || interview.interviewDate),
      interviewTime: timeVal,
      managerId: String(matchedManager),
      mode: normalizeMode(interview.mode),
      meetingLink: interview.meetingLink || "",
      notes: interview.notes || "",
    });
    setModalOpen(true);
  };

  const handleModalSubmit = async (e) => {
    e.preventDefault();
    setModalError("");

    if (!editingInterview && !form.candidateId) {
      setModalError("Please select a candidate.");
      return;
    }
    if (!form.managerId) {
      setModalError("Please select an interviewer.");
      return;
    }
    if (!form.interviewDate || !form.interviewTime) {
      setModalError("Please select interview date and time.");
      return;
    }
    const todayKey = toLocalDateKey(new Date());
    if (form.interviewDate < todayKey) {
      setModalError("Interview date cannot be in the past.");
      return;
    }
    if (isPastInterviewDateTime(form.interviewDate, form.interviewTime)) {
      setModalError("Interview time cannot be in the past. Please select a future time.");
      return;
    }
    if (form.mode === "Online" && !form.meetingLink.trim()) {
      setModalError("Meeting link is required for Online interviews.");
      return;
    }
    if (form.mode === "Online" && !isValidHttpUrl(form.meetingLink)) {
      setModalError("Invalid meeting link. Please enter a valid URL starting with https://");
      return;
    }

    const headers = getHeaders();
    if (!headers) return;

    const timeFormatted =
      form.interviewTime.length === 5 ? `${form.interviewTime}:00` : form.interviewTime;

    const payload = editingInterview
      ? {
          interviewDate: form.interviewDate,
          interviewTime: timeFormatted,
          mode: form.mode,
          meetingLink: form.meetingLink.trim(),
          notes: form.notes.trim(),
          managerId: Number(form.managerId),
          status: "Rescheduled",
        }
      : {
          applicationId: Number(form.candidateId),
          interviewDate: form.interviewDate,
          interviewTime: timeFormatted,
          managerId: Number(form.managerId),
          mode: form.mode,
          meetingLink: form.meetingLink.trim(),
          notes: form.notes.trim(),
        };

    try {
      setSaving(true);
      const url = editingInterview ? `${INTERVIEW_API}/${editingInterview.id}` : INTERVIEW_API;
      const res = await fetch(url, {
        method: editingInterview ? "PUT" : "POST",
        headers,
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(extractApiErrorMessage(msg));
      }

      setNotice({
        type: "success",
        message: editingInterview
          ? "Interview rescheduled and notifications sent."
          : "Interview scheduled successfully.",
      });
      setModalOpen(false);
      setModalError("");
      setEditingInterview(null);
      setForm(initialForm);
      await fetchAllData();
    } catch (err) {
      console.error("Save interview error:", err);
      setModalError(err.message || "Unable to save interview.");
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (interview, nextStatus) => {
    const headers = getHeaders();
    if (!headers) return;

    try {
      setActionBusy(`status-${nextStatus}`);
      const res = await fetch(`${INTERVIEW_API}/${interview.id}/status`, {
        method: "PATCH",
        headers,
        body: JSON.stringify({ status: nextStatus }),
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Status update failed");
      }

      setInterviews((prev) =>
        prev.map((item) => (item.id === interview.id ? { ...item, status: nextStatus } : item))
      );
      setNotice({
        type: "success",
        message: `Interview marked as ${nextStatus}.`,
      });
      setCancelTarget(null);
      setMenuOpen(false);
    } catch (err) {
      console.error("Status update error:", err);
      setNotice({ type: "error", message: `Unable to update status: ${err.message}` });
    } finally {
      setActionBusy("");
    }
  };

  const handleSendReminder = async (interview) => {
    const headers = getHeaders();
    if (!headers) return;

    try {
      setActionBusy("reminder");
      const res = await fetch(`${INTERVIEW_API}/${interview.id}/send-reminder`, {
        method: "POST",
        headers,
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Reminder send failed");
      }

      setInterviews((prev) =>
        prev.map((item) => (item.id === interview.id ? { ...item, reminderSent: true } : item))
      );
      setNotice({
        type: "success",
        message: `Reminder email sent to ${interview.candidateName}.`,
      });
    } catch (err) {
      console.error("Reminder error:", err);
      setNotice({ type: "error", message: `Reminder failed: ${err.message}` });
    } finally {
      setActionBusy("");
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    const headers = getHeaders();
    if (!headers) return;

    try {
      setActionBusy("delete");
      const res = await fetch(`${INTERVIEW_API}/${deleteTarget.id}`, {
        method: "DELETE",
        headers,
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Delete failed");
      }

      setInterviews((prev) => prev.filter((item) => item.id !== deleteTarget.id));
      if (selectedId === deleteTarget.id) setSelectedId(null);
      setNotice({
        type: "success",
        message: `Deleted interview for ${deleteTarget.candidateName}.`,
      });
      setDeleteTarget(null);
    } catch (err) {
      console.error("Delete interview error:", err);
      setNotice({ type: "error", message: `Delete failed: ${err.message}` });
    } finally {
      setActionBusy("");
    }
  };

  const selectedStatus = selectedInterview ? normalizeStatus(selectedInterview.status) : "Scheduled";
  const selectedStatusTone = STATUS_META[selectedStatus]?.tone || "scheduled";
  const selectedMode = selectedInterview ? normalizeMode(selectedInterview.mode) : "Online";
  const canJoinMeeting =
    Boolean(selectedInterview) &&
    selectedMode === "Online" &&
    isValidHttpUrl(selectedInterview?.meetingLink) &&
    selectedStatus !== "Cancelled";
  const isTerminalStatus = selectedStatus === "Cancelled" || selectedStatus === "Completed";

  const selectedDateBadge = useMemo(() => {
    if (!selectedDateKey) return "";
    const d = new Date(`${selectedDateKey}T00:00:00`);
    if (Number.isNaN(d.getTime())) return selectedDateKey;
    return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  }, [selectedDateKey]);

  return (
    <div className="admin-int-page">
      {/* Header Row + Full-Width 4 Status KPI Cards */}
      <header className="admin-int-header">
        <div className="admin-int-hero-top">
          <div className="admin-int-title-block">
            <span className="admin-int-title-icon" aria-hidden="true">
              <CalendarClock size={22} />
            </span>
            <div>
              <h1>Interviews</h1>
              <p>Schedule, manage, and track candidate interviews.</p>
            </div>
          </div>

          <button
            type="button"
            className="admin-int-schedule-cta"
            onClick={openScheduleModal}
          >
            <Plus size={15} aria-hidden="true" />
            <span>Schedule Interview</span>
          </button>
        </div>

        <div className="admin-int-kpi-row">
          {[
            { key: "Scheduled", label: "Scheduled", icon: CalendarDays, tone: "scheduled" },
            { key: "Completed", label: "Completed", icon: CheckCircle2, tone: "completed" },
            { key: "Rescheduled", label: "Rescheduled", icon: RefreshCw, tone: "rescheduled" },
            { key: "Cancelled", label: "Cancelled", icon: XCircle, tone: "cancelled" },
          ].map((kpi) => {
            const Icon = kpi.icon;
            const isActive = appliedFilters.status === kpi.key;
            return (
              <button
                key={kpi.key}
                type="button"
                className={`admin-int-kpi-card is-${kpi.tone} ${isActive ? "is-active" : ""}`}
                onClick={() => handleKpiToggle(kpi.key)}
                title={`Filter ${kpi.label} interviews`}
              >
                <span className="admin-int-kpi-icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <span className="admin-int-kpi-copy">
                  <strong>{loading ? "—" : statusCounts[kpi.key]}</strong>
                  <span>{kpi.label}</span>
                </span>
                <span className="admin-int-kpi-watermark" aria-hidden="true">
                  <Icon size={50} strokeWidth={1.6} />
                </span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Inline Toast Notice */}
      {notice ? (
        <div
          role="status"
          aria-live="polite"
          className={`admin-int-toast is-${notice.type}`}
        >
          <span>{notice.message}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Dismiss notification"
          >
            <X size={14} />
          </button>
        </div>
      ) : null}

      {/* Main 3-Column Workspace */}
      <div className="admin-int-grid">
        {/* Column 1: Interactive Calendar + Filters */}
        <aside className="admin-int-card admin-int-left-col">
          <div className="admin-int-cal-section">
            <h2 className="admin-int-card-heading">
              <CalendarDays size={16} aria-hidden="true" />
              <span>Interview Calendar</span>
            </h2>

            <div className="admin-int-cal-nav">
              <button
                type="button"
                className="admin-int-cal-arrow"
                onClick={() => handleShiftMonth(-1)}
                aria-label="Previous month"
              >
                <ChevronLeft size={16} />
              </button>
              <strong>{monthHeading}</strong>
              <button
                type="button"
                className="admin-int-cal-arrow"
                onClick={() => handleShiftMonth(1)}
                aria-label="Next month"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="admin-int-cal-weekdays">
              {WEEKDAYS.map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>

            <div className="admin-int-cal-grid">
              {calendarCells.map((cell) => {
                const dots = dateStatusMap.get(cell.key) || [];
                const isSelected = selectedDateKey === cell.key;
                const isToday = todayKey === cell.key;

                return (
                  <button
                    key={cell.key}
                    type="button"
                    className={`admin-int-cal-cell ${cell.isOutside ? "is-outside" : ""} ${
                      isSelected ? "is-selected" : ""
                    } ${isToday && !isSelected ? "is-today" : ""}`}
                    onClick={() =>
                      setSelectedDateKey((prev) => (prev === cell.key ? "" : cell.key))
                    }
                    aria-pressed={isSelected}
                  >
                    <span>{cell.day}</span>
                    {dots.length > 0 ? (
                      <span className="admin-int-cal-dots" aria-hidden="true">
                        {dots.map((statusName) => (
                          <i
                            key={statusName}
                            style={{
                              backgroundColor: isSelected
                                ? "#ffffff"
                                : STATUS_META[statusName]?.dotColor || "#0b7c8f",
                            }}
                          />
                        ))}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="admin-int-filters-section">
            <div className="admin-int-filters-title">
              <Filter size={15} aria-hidden="true" />
              <h3>Filters</h3>
            </div>

            <div className="admin-int-filter-fields">
              <div className="admin-int-filter-row">
                <label htmlFor="int-filter-position">Position</label>
                <div className="admin-int-select-wrap">
                  <Briefcase size={14} className="admin-int-field-icon" aria-hidden="true" />
                  <select
                    id="int-filter-position"
                    value={draftFilters.position}
                    onChange={(e) => handleFilterChange("position", e.target.value)}
                  >
                    <option value="all">All Positions</option>
                    {availablePositions.map((pos) => (
                      <option key={pos} value={pos}>
                        {pos}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="admin-int-filter-row">
                <label htmlFor="int-filter-status">Status</label>
                <div className="admin-int-select-wrap">
                  <Layers size={14} className="admin-int-field-icon" aria-hidden="true" />
                  <select
                    id="int-filter-status"
                    value={draftFilters.status}
                    onChange={(e) => handleFilterChange("status", e.target.value)}
                  >
                    <option value="all">All Status</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="Completed">Completed</option>
                    <option value="Rescheduled">Rescheduled</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              <div className="admin-int-filter-row">
                <label htmlFor="int-filter-mode">Mode</label>
                <div className="admin-int-select-wrap">
                  <Video size={14} className="admin-int-field-icon" aria-hidden="true" />
                  <select
                    id="int-filter-mode"
                    value={draftFilters.mode}
                    onChange={(e) => handleFilterChange("mode", e.target.value)}
                  >
                    <option value="all">All Modes</option>
                    <option value="Online">Online</option>
                    <option value="Offline">Offline</option>
                    <option value="Phone">Phone</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="admin-int-filter-actions">
              <button
                type="button"
                className="admin-int-reset-btn"
                onClick={handleResetFilters}
              >
                <RotateCcw size={14} aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Column 2: Searchable Interview List */}
        <section className="admin-int-card admin-int-list-col" aria-label="Interview List">
          <div className="admin-int-list-top">
            <div className="admin-int-list-title">
              <Calendar size={16} aria-hidden="true" />
              <h2>Interview List ({filteredInterviews.length})</h2>
            </div>

            <div className="admin-int-search-wrap">
              <Search size={15} className="admin-int-search-icon" aria-hidden="true" />
              <input
                type="search"
                placeholder="Search by candidate, position..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search interviews by candidate or position"
              />
              {searchQuery ? (
                <button
                  type="button"
                  className="admin-int-search-clear"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  <X size={13} />
                </button>
              ) : null}
            </div>
          </div>

          {selectedDateKey ? (
            <div className="admin-int-active-date-bar">
              <span>
                Showing interviews on <strong>{selectedDateBadge}</strong>
              </span>
              <button type="button" onClick={() => setSelectedDateKey("")}>
                Clear Date
              </button>
            </div>
          ) : null}

          <div className="admin-int-list-scroll">
            {loading ? (
              <div className="admin-int-skeleton-list" aria-busy="true">
                {[1, 2, 3, 4].map((n) => (
                  <div key={n} className="admin-int-skeleton-card" />
                ))}
              </div>
            ) : filteredInterviews.length === 0 ? (
              <div className="admin-int-empty">
                <CalendarClock size={28} aria-hidden="true" />
                <h3>No matching interviews</h3>
                <p>
                  {interviews.length === 0
                    ? "Schedule your first candidate interview to populate this list."
                    : "Try clearing your date, search, or filter selections."}
                </p>
                {interviews.length > 0 ? (
                  <button type="button" className="admin-int-reset-btn" onClick={handleResetFilters}>
                    <RotateCcw size={14} aria-hidden="true" />
                    <span>Reset All Filters</span>
                  </button>
                ) : (
                  <button type="button" className="admin-int-apply-btn" onClick={openScheduleModal}>
                    <Plus size={14} aria-hidden="true" />
                    <span>Schedule Interview</span>
                  </button>
                )}
              </div>
            ) : (
              filteredInterviews.map((interview) => {
                const dateBadge = getDateBadgeParts(interview);
                const status = normalizeStatus(interview.status);
                const tone = STATUS_META[status]?.tone || "scheduled";
                const mode = normalizeMode(interview.mode);
                const isSelected = selectedInterview?.id === interview.id;
                const ModeIcon = mode === "Offline" ? Building2 : mode === "Phone" ? Phone : Video;

                return (
                  <button
                    key={interview.id}
                    type="button"
                    className={`admin-int-item ${isSelected ? "is-selected" : ""}`}
                    onClick={() => setSelectedId(interview.id)}
                  >
                    <div className="admin-int-date-badge">
                      <small>{dateBadge.dayName}</small>
                      <strong>{dateBadge.dayNum}</strong>
                      <span>{dateBadge.monthName}</span>
                    </div>

                    <div className="admin-int-item-main">
                      <h3>{interview.candidateName}</h3>
                      <p className="admin-int-item-role">
                        <Briefcase size={13} aria-hidden="true" />
                        <span>{interview.jobTitle}</span>
                      </p>
                      <div className="admin-int-item-meta">
                        <span>
                          <Clock size={12} aria-hidden="true" />
                          {formatTimeSlot(interview)}
                        </span>
                        <span>
                          <ModeIcon size={12} aria-hidden="true" />
                          {mode}
                        </span>
                      </div>
                    </div>

                    <div className="admin-int-item-right">
                      <span className={`admin-int-status-pill is-${tone}`}>
                        {status === "Completed" ? (
                          <CheckCircle2 size={12} aria-hidden="true" />
                        ) : status === "Rescheduled" ? (
                          <RefreshCw size={12} aria-hidden="true" />
                        ) : status === "Cancelled" ? (
                          <XCircle size={12} aria-hidden="true" />
                        ) : (
                          <CalendarDays size={12} aria-hidden="true" />
                        )}
                        <span>{status}</span>
                      </span>
                      <ChevronRight size={16} className="admin-int-item-chevron" aria-hidden="true" />
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </section>

        {/* Column 3: Sticky Interview Details */}
        <aside className="admin-int-card admin-int-detail-col" aria-label="Interview Details">
          <div className="admin-int-detail-head">
            <div className="admin-int-detail-title">
              <span className="admin-int-detail-badge" aria-hidden="true">
                <UserCheck size={16} />
              </span>
              <h2>Interview Details</h2>
            </div>

            {selectedInterview ? (
              <div className="admin-int-more-wrap" ref={menuRef}>
                <button
                  type="button"
                  className="admin-int-more-btn"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  aria-label="More interview actions"
                >
                  <MoreHorizontal size={18} />
                </button>
                {menuOpen ? (
                  <div className="admin-int-more-menu" role="menu">
                    {selectedStatus !== "Completed" && selectedStatus !== "Cancelled" ? (
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => handleStatusChange(selectedInterview, "Completed")}
                        disabled={Boolean(actionBusy)}
                      >
                        <CheckCircle2 size={14} aria-hidden="true" />
                        <span>Mark as Completed</span>
                      </button>
                    ) : null}
                    <button
                      type="button"
                      role="menuitem"
                      className="is-danger"
                      onClick={() => {
                        setMenuOpen(false);
                        setDeleteTarget(selectedInterview);
                      }}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                      <span>Delete Permanently</span>
                    </button>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>

          {!selectedInterview ? (
            <div className="admin-int-detail-empty">
              <UserCheck size={30} aria-hidden="true" />
              <p>Select an interview from the list to inspect full schedule details and actions.</p>
            </div>
          ) : (
            <div className="admin-int-detail-body">
              <div className="admin-int-candidate-card">
                <div className="admin-int-avatar">{getInitials(selectedInterview.candidateName)}</div>
                <div className="admin-int-candidate-info">
                  <h3>{selectedInterview.candidateName}</h3>
                  {selectedInterview.email ? (
                    <a href={`mailto:${selectedInterview.email}`} className="admin-int-contact-link">
                      <Mail size={13} aria-hidden="true" />
                      <span>{selectedInterview.email}</span>
                    </a>
                  ) : null}
                  {selectedInterview.phoneNumber ? (
                    <a
                      href={`tel:${selectedInterview.phoneNumber}`}
                      className="admin-int-contact-link"
                    >
                      <Phone size={13} aria-hidden="true" />
                      <span>{selectedInterview.phoneNumber}</span>
                    </a>
                  ) : (
                    <span className="admin-int-contact-muted">
                      <Phone size={13} aria-hidden="true" />
                      <span>Phone not provided</span>
                    </span>
                  )}
                </div>
              </div>

              <div className="admin-int-meta-list">
                <div className="admin-int-meta-row">
                  <span>
                    <Briefcase size={14} aria-hidden="true" />
                    Job Position
                  </span>
                  <strong>{selectedInterview.jobTitle || "Not specified"}</strong>
                </div>

                <div className="admin-int-meta-row">
                  <span>
                    <Calendar size={14} aria-hidden="true" />
                    Interview Date
                  </span>
                  <strong>{formatDetailDate(selectedInterview)}</strong>
                </div>

                <div className="admin-int-meta-row">
                  <span>
                    <Clock size={14} aria-hidden="true" />
                    Interview Time
                  </span>
                  <strong>{formatTimeSlot(selectedInterview)} (30 mins)</strong>
                </div>

                <div className="admin-int-meta-row">
                  <span>
                    <Video size={14} aria-hidden="true" />
                    Interview Mode
                  </span>
                  <strong>
                    {detectPlatformLabel(selectedInterview.mode, selectedInterview.meetingLink)}
                  </strong>
                </div>

                <div className="admin-int-meta-row">
                  <span>
                    <UserCheck size={14} aria-hidden="true" />
                    Interviewer
                  </span>
                  <div className="admin-int-interviewer-copy">
                    <strong>{selectedInterview.interviewer || "Unassigned"}</strong>
                    {selectedInterview.interviewerEmail ? (
                      <small>{selectedInterview.interviewerEmail}</small>
                    ) : null}
                  </div>
                </div>

                <div className="admin-int-meta-row">
                  <span>
                    <Layers size={14} aria-hidden="true" />
                    Status
                  </span>
                  <span className={`admin-int-status-pill is-${selectedStatusTone}`}>
                    {selectedStatus}
                  </span>
                </div>
              </div>

              <div className="admin-int-notes-block">
                <div className="admin-int-notes-head">
                  <span>
                    <FileText size={14} aria-hidden="true" />
                    Notes
                  </span>
                  {selectedInterview.reminderSent ? (
                    <small className="admin-int-reminder-chip">Reminder Sent</small>
                  ) : null}
                </div>
                <div className="admin-int-notes-box">
                  {selectedInterview.notes?.trim()
                    ? selectedInterview.notes
                    : "No interview notes added for this round."}
                </div>
              </div>

              <div className="admin-int-detail-actions">
                {canJoinMeeting ? (
                  <a
                    href={selectedInterview.meetingLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="admin-int-btn is-primary"
                  >
                    <Video size={15} aria-hidden="true" />
                    <span>Join Meeting</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="admin-int-btn is-primary"
                    disabled
                    title={
                      selectedMode !== "Online"
                        ? selectedInterview.meetingLink || `${selectedMode} interview`
                        : "No valid meeting link attached"
                    }
                  >
                    <Video size={15} aria-hidden="true" />
                    <span>{selectedMode === "Offline" ? "In-Person" : "No Link"}</span>
                  </button>
                )}

                <button
                  type="button"
                  className="admin-int-btn is-outline"
                  onClick={() => openRescheduleModal(selectedInterview)}
                  disabled={selectedStatus === "Cancelled"}
                >
                  <CalendarClock size={15} aria-hidden="true" />
                  <span>Reschedule</span>
                </button>

                <button
                  type="button"
                  className="admin-int-btn is-outline"
                  onClick={() => handleSendReminder(selectedInterview)}
                  disabled={isTerminalStatus || actionBusy === "reminder"}
                >
                  <Send size={14} aria-hidden="true" />
                  <span>
                    {actionBusy === "reminder" ? "Sending..." : "Send Reminder"}
                  </span>
                </button>

                <button
                  type="button"
                  className="admin-int-btn is-danger"
                  onClick={() => setCancelTarget(selectedInterview)}
                  disabled={isTerminalStatus || Boolean(actionBusy)}
                >
                  <XCircle size={15} aria-hidden="true" />
                  <span>Cancel Interview</span>
                </button>
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* Schedule / Reschedule Modal */}
      {modalOpen ? (
        <div
          className="admin-int-modal-backdrop"
          role="presentation"
          onClick={() => {
            if (!saving) setModalOpen(false);
          }}
        >
          <div
            ref={scheduleModalRef}
            className="admin-int-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="int-modal-heading"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-int-modal-head">
              <div>
                <h3 id="int-modal-heading">
                  {editingInterview ? "Reschedule Interview" : "Schedule New Interview"}
                </h3>
                <p>
                  {editingInterview
                    ? `Update schedule for ${editingInterview.candidateName} and notify both parties.`
                    : "Select a shortlisted candidate, assign an interviewer, and send invites."}
                </p>
              </div>
              <button
                type="button"
                className="admin-int-modal-close"
                onClick={() => {
                  setModalOpen(false);
                  setModalError("");
                }}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleModalSubmit} className="admin-int-modal-form" noValidate>
              {modalError ? (
                <div className="admin-int-modal-error" role="alert">
                  <XCircle size={16} aria-hidden="true" />
                  <span>{modalError}</span>
                </div>
              ) : null}
              <label className="admin-int-form-field">
                <span>Candidate *</span>
                <select
                  value={form.candidateId}
                  onChange={(e) => setForm((p) => ({ ...p, candidateId: e.target.value }))}
                  disabled={Boolean(editingInterview)}
                  required
                >
                  <option value="">
                    {editingInterview || unscheduledShortlistedCandidates.length > 0
                      ? "Select Shortlisted Candidate"
                      : "All shortlisted candidates are already scheduled"}
                  </option>
                  {editingInterview ? (
                    <option value={form.candidateId}>
                      {editingInterview.candidateName} — {editingInterview.jobTitle}
                    </option>
                  ) : null}
                  {!editingInterview
                    ? unscheduledShortlistedCandidates.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name} — {c.jobTitle}
                        </option>
                      ))
                    : null}
                </select>
              </label>

              <div className="admin-int-form-row">
                <label className="admin-int-form-field">
                  <span>Interview Date *</span>
                  <input
                    type="date"
                    min={toLocalDateKey(new Date())}
                    value={form.interviewDate}
                    onChange={(e) => setForm((p) => ({ ...p, interviewDate: e.target.value }))}
                    required
                  />
                </label>

                <div className="admin-int-form-field">
                  <span id="int-modal-time-label">Interview Time *</span>
                  <InterviewTimePicker
                    value={form.interviewTime}
                    onChange={(nextTime) => setForm((p) => ({ ...p, interviewTime: nextTime }))}
                    labelledBy="int-modal-time-label"
                    selectedDate={form.interviewDate}
                  />
                </div>
              </div>

              <div className="admin-int-form-row">
                <label className="admin-int-form-field">
                  <span>Interviewer *</span>
                  <select
                    value={form.managerId}
                    onChange={(e) => setForm((p) => ({ ...p, managerId: e.target.value }))}
                    required
                  >
                    <option value="">Select Interviewer</option>
                    {managers.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} ({m.email})
                      </option>
                    ))}
                  </select>
                </label>

                <label className="admin-int-form-field">
                  <span>Mode *</span>
                  <select
                    value={form.mode}
                    onChange={(e) => setForm((p) => ({ ...p, mode: e.target.value }))}
                  >
                    <option value="Online">Online</option>
                    <option value="Offline">Offline</option>
                    <option value="Phone">Phone</option>
                  </select>
                </label>
              </div>

              <label className="admin-int-form-field">
                <span>
                  {form.mode === "Online" ? "Meeting Link *" : "Location / Contact Notes"}
                </span>
                <input
                  type="text"
                  placeholder={
                    form.mode === "Online"
                      ? "https://meet.google.com/..."
                      : "Office floor / conference room or phone number"
                  }
                  value={form.meetingLink}
                  onChange={(e) => setForm((p) => ({ ...p, meetingLink: e.target.value }))}
                />
              </label>

              <label className="admin-int-form-field">
                <span>Notes</span>
                <textarea
                  rows={3}
                  placeholder="Round focus areas, technical topics, or instructions..."
                  value={form.notes}
                  onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                />
              </label>

              <div className="admin-int-modal-footer">
                <button
                  type="button"
                  className="admin-int-reset-btn"
                  onClick={() => setModalOpen(false)}
                  disabled={saving}
                >
                  Cancel
                </button>
                <button type="submit" className="admin-int-apply-btn" disabled={saving}>
                  {saving
                    ? "Saving..."
                    : editingInterview
                    ? "Save Reschedule"
                    : "Schedule Interview"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      {/* Cancel Confirmation Modal */}
      {cancelTarget ? (
        <div
          className="modal-overlay"
          onClick={() => {
            if (!actionBusy) setCancelTarget(null);
          }}
        >
          <div
            ref={cancelModalRef}
            className="modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="int-cancel-title"
            aria-describedby="int-cancel-desc"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="int-cancel-title">Cancel Interview</h3>
            <p id="int-cancel-desc">
              Are you sure you want to cancel the interview for{" "}
              <strong>{cancelTarget.candidateName}</strong>? Both the candidate and interviewer will
              be notified.
            </p>
            <div className="modal-actions">
              <button
                ref={cancelKeepBtnRef}
                type="button"
                className="job-modal-cancel-btn"
                onClick={() => setCancelTarget(null)}
                disabled={Boolean(actionBusy)}
              >
                Keep Scheduled
              </button>
              <button
                type="button"
                className="delete-btn job-modal-action-btn"
                onClick={() => handleStatusChange(cancelTarget, "Cancelled")}
                disabled={Boolean(actionBusy)}
              >
                {actionBusy === "status-Cancelled" ? "Cancelling..." : "Confirm Cancel"}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Permanent Delete Modal */}
      {deleteTarget ? (
        <div
          className="modal-overlay"
          onClick={() => {
            if (actionBusy !== "delete") setDeleteTarget(null);
          }}
        >
          <div
            ref={deleteModalRef}
            className="modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="int-delete-title"
            aria-describedby="int-delete-desc"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="int-delete-title">Delete Interview</h3>
            <p id="int-delete-desc">
              Permanently remove the interview record for{" "}
              <strong>{deleteTarget.candidateName}</strong>?
            </p>
            <div className="modal-actions">
              <button
                ref={deleteCancelRef}
                type="button"
                className="job-modal-cancel-btn"
                onClick={() => setDeleteTarget(null)}
                disabled={actionBusy === "delete"}
              >
                Cancel
              </button>
              <button
                type="button"
                className="delete-btn job-modal-action-btn"
                onClick={handleDeleteConfirm}
                disabled={actionBusy === "delete"}
              >
                {actionBusy === "delete" ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default Interviews;
