import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useModalFocus } from "../../hooks/useModalFocus";
import {
  Briefcase,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  ClipboardCheck,
  Code2,
  Home,
  Layers,
  Lightbulb,
  Mail,
  MessageSquare,
  PauseCircle,
  Phone,
  Plus,
  Save,
  Search,
  Send,
  Star,
  Target,
  ThumbsUp,
  Trash2,
  TrendingUp,
  User,
  Users,
  X,
  XCircle,
} from "lucide-react";
import "./Admin.css";
import "./InterviewFeedback.css";
import { buildApiUrl } from "../../config/api";

const FEEDBACK_ALL_API = buildApiUrl("InterviewFeedback/all");
const FEEDBACK_SAVE_API = buildApiUrl("InterviewFeedback/admin-save");
const FEEDBACK_BASE_API = buildApiUrl("InterviewFeedback");
const INTERVIEWS_API = buildApiUrl("Interview");

const STAGE_OPTIONS = [
  "Technical Round",
  "HR Round",
  "Managerial Round",
  "Final Round",
  "Others",
];

const PRESET_STAGES = new Set(STAGE_OPTIONS.filter((s) => s !== "Others"));

const BADGE_TONE_CLASS = {
  "strong hire": "is-strong-hire",
  hire: "is-hire",
  hold: "is-hold",
  reject: "is-reject",
  draft: "is-draft",
  pending: "is-pending",
};

const RECOMMENDATION_OPTIONS = [
  { key: "Strong Hire", label: "Strong Hire", tone: "strong-hire", icon: CheckCircle2 },
  { key: "Hire", label: "Hire", tone: "hire", icon: ThumbsUp },
  { key: "Hold", label: "Hold", tone: "hold", icon: PauseCircle },
  { key: "Reject", label: "Reject", tone: "reject", icon: XCircle },
];

const COMPETENCIES = [
  {
    key: "technical",
    label: "Technical Skills",
    subtitle: "Programming, DSA, domain knowledge",
    icon: Code2,
  },
  {
    key: "problemSolving",
    label: "Problem Solving",
    subtitle: "Analytical thinking, approach, solution",
    icon: Lightbulb,
  },
  {
    key: "communication",
    label: "Communication",
    subtitle: "Clarity, articulation, collaboration",
    icon: MessageSquare,
  },
  {
    key: "culturalFit",
    label: "Cultural Fit",
    subtitle: "Attitude, ownership, team alignment",
    icon: Users,
  },
];

const parseBullets = (raw) => {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw.filter(Boolean);
  const trimmed = String(raw).trim();
  if (!trimmed) return [];
  if (trimmed.startsWith("[")) {
    try {
      const arr = JSON.parse(trimmed);
      if (Array.isArray(arr)) return arr.map((s) => String(s).trim()).filter(Boolean);
    } catch {
      // fall back to newline split
    }
  }
  return trimmed
    .split(/\r?\n/)
    .map((line) => line.replace(/^[-•*✓]\s*/, "").trim())
    .filter(Boolean);
};

const normalizeRecommendation = (raw) => {
  const val = String(raw || "").trim().toLowerCase();
  if (!val || val === "pending" || val === "draft") return "";
  if (val === "strong hire" || val === "selected") return "Strong Hire";
  if (val === "hire") return "Hire";
  if (val === "hold" || val === "on hold") return "Hold";
  if (val === "reject" || val === "rejected") return "Reject";
  return "";
};

const getInitials = (name = "") => {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "NA";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const formatDateTimeDisplay = (dateVal, timeVal) => {
  if (!dateVal) return "Date TBD";
  const dateObj = new Date(dateVal);
  if (Number.isNaN(dateObj.getTime())) return "Date TBD";
  const day = String(dateObj.getDate()).padStart(2, "0");
  const month = dateObj.toLocaleDateString("en-US", { month: "short" });
  const year = dateObj.getFullYear();

  if (timeVal) {
    const [h = "0", m = "0"] = String(timeVal).split(":");
    const hh = Number(h);
    const mm = Number(m);
    if (!Number.isNaN(hh) && !Number.isNaN(mm)) {
      const timeStr = new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date(2000, 0, 1, hh, mm));
      return `${day} ${month} ${year}, ${timeStr}`;
    }
  }

  return `${day} ${month} ${year}`;
};

const getVerdictMeta = (score) => {
  if (score >= 4.5) {
    return {
      label: "Outstanding",
      summary: "Exceptional technical depth, execution clarity and strong leadership potential.",
    };
  }
  if (score >= 3.8) {
    return {
      label: "Very Good",
      summary: "Strong technical skills with good problem-solving approach.",
    };
  }
  if (score >= 3.0) {
    return {
      label: "Good",
      summary: "Solid foundational understanding with room to deepen edge-case reasoning.",
    };
  }
  if (score >= 2.0) {
    return {
      label: "Average",
      summary: "Demonstrates basic familiarity; requires additional mentoring and practice.",
    };
  }
  return {
    label: "Needs Improvement",
    summary: "Did not meet core round expectations across key evaluation areas.",
  };
};

const buildDraftFromRecord = (record) => {
  if (!record) {
    return {
      feedbackId: null,
      interviewId: 0,
      interviewStage: "Technical Round",
      customStage: "",
      scores: { technical: 4.0, problemSolving: 4.0, communication: 4.0, culturalFit: 4.0 },
      strengths: [],
      improvements: [],
      comments: "",
      recommendation: "",
    };
  }

  const baseRating = Number(record.overallScore ?? record.rating ?? 4) || 4;
  const clampScore = (v) => Math.max(0.5, Math.min(5, Number(v) || baseRating));
  const rawStage = String(record.interviewStage || "Technical Round").trim();
  const isPresetStage = PRESET_STAGES.has(rawStage);

  return {
    feedbackId: record.feedbackId || null,
    interviewId: record.interviewId || 0,
    interviewStage: isPresetStage ? rawStage : "Others",
    customStage: isPresetStage ? "" : rawStage,
    scores: {
      technical: clampScore(record.technicalRating ?? baseRating),
      problemSolving: clampScore(record.problemSolvingRating ?? baseRating),
      communication: clampScore(record.communicationRating ?? baseRating),
      culturalFit: clampScore(record.culturalFitRating ?? baseRating),
    },
    strengths: parseBullets(record.keyStrengths),
    improvements: parseBullets(record.areasForImprovement),
    comments: record.comments || "",
    recommendation: normalizeRecommendation(
      record.recommendation || record.adminDecision || record.interviewerStatus
    ),
  };
};

const CandidateSwitcherDropdown = ({ candidates, activeRecord, onSelect }) => {
  const [open, setOpen] = useState(false);
  const [quickFilter, setQuickFilter] = useState("");
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const handleOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [open]);

  const visibleCandidates = useMemo(() => {
    const q = quickFilter.trim().toLowerCase();
    if (!q) return candidates;
    return candidates.filter((c) =>
      `${c.candidateName} ${c.jobTitle} ${c.badgeLabel}`.toLowerCase().includes(q)
    );
  }, [candidates, quickFilter]);

  const activeBadgeTone =
    BADGE_TONE_CLASS[String(activeRecord?.badgeLabel || "Pending").toLowerCase()] || "is-pending";

  return (
    <div className="admin-fb-candidate-select" ref={wrapperRef}>
      <button
        type="button"
        className={`admin-fb-cand-trigger ${open ? "is-open" : ""}`}
        onClick={() => {
          setOpen((p) => !p);
          setQuickFilter("");
        }}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select candidate evaluation"
      >
        <span className="admin-fb-cand-trigger-main">
          <span className="admin-fb-cand-mini-avatar">
            {getInitials(activeRecord?.candidateName || "")}
          </span>
          <span className="admin-fb-cand-trigger-text">
            <strong>{activeRecord?.candidateName || "Select Candidate"}</strong>
            <small>{activeRecord?.jobTitle || "No candidates"}</small>
          </span>
        </span>
        <span className="admin-fb-cand-trigger-right">
          {activeRecord ? (
            <span className={`admin-fb-cand-badge ${activeBadgeTone}`}>
              {activeRecord.badgeLabel}
            </span>
          ) : null}
          <ChevronDown size={15} className="admin-fb-cand-chevron" aria-hidden="true" />
        </span>
      </button>

      {open ? (
        <div
          className="admin-fb-cand-menu"
          role="dialog"
          aria-label="Completed candidates list"
        >
          <div className="admin-fb-cand-menu-head">
            <span>Completed Candidates ({candidates.length})</span>
            <div className="admin-fb-cand-menu-search">
              <Search size={13} aria-hidden="true" />
              <input
                type="text"
                placeholder="Filter list..."
                value={quickFilter}
                onChange={(e) => setQuickFilter(e.target.value)}
                aria-label="Filter candidate dropdown"
              />
              {quickFilter ? (
                <button
                  type="button"
                  onClick={() => setQuickFilter("")}
                  aria-label="Clear filter"
                >
                  <X size={12} />
                </button>
              ) : null}
            </div>
          </div>

          <div className="admin-fb-cand-list" role="listbox" aria-label="Candidates">
            {visibleCandidates.length === 0 ? (
              <div className="admin-fb-cand-empty">No matching candidates</div>
            ) : (
              visibleCandidates.map((rec) => {
                const isSelected = rec.key === activeRecord?.key;
                const badgeClass =
                  BADGE_TONE_CLASS[String(rec.badgeLabel || "Pending").toLowerCase()] || "is-pending";
                return (
                  <button
                    key={rec.key}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={`admin-fb-cand-option ${isSelected ? "is-selected" : ""}`}
                    onClick={() => {
                      onSelect(rec);
                      setOpen(false);
                    }}
                  >
                    <span className="admin-fb-cand-opt-avatar">
                      {getInitials(rec.candidateName)}
                    </span>
                    <span className="admin-fb-cand-opt-copy">
                      <strong>{rec.candidateName}</strong>
                      <small>
                        {rec.jobTitle} • {formatDateTimeDisplay(rec.interviewDate, rec.interviewTime)}
                      </small>
                    </span>
                    <span className="admin-fb-cand-opt-right">
                      <span className={`admin-fb-cand-badge ${badgeClass}`}>
                        {rec.badgeLabel}
                      </span>
                      {isSelected ? <Check size={14} className="admin-fb-cand-check" /> : null}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
};

const StageSelector = ({ stageValue, customStageValue, onStageChange, onCustomChange }) => {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const customInputRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const handleOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [open]);

  const displayLabel =
    stageValue === "Others"
      ? customStageValue.trim() || "Others"
      : stageValue || "Technical Round";

  return (
    <div className="admin-fb-stage-wrap" ref={wrapRef}>
      <button
        type="button"
        className={`admin-fb-stage-pill ${open ? "is-open" : ""}`}
        onClick={() => setOpen((p) => !p)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Interview stage"
      >
        <span>{displayLabel}</span>
        <ChevronDown size={13} className="admin-fb-stage-chevron" aria-hidden="true" />
      </button>

      {open ? (
        <div className="admin-fb-stage-menu" role="listbox" aria-label="Interview stage options">
          {STAGE_OPTIONS.map((stage) => {
            const isSelected = stageValue === stage;
            return (
              <button
                key={stage}
                type="button"
                role="option"
                aria-selected={isSelected}
                className={`admin-fb-stage-opt ${isSelected ? "is-selected" : ""}`}
                onClick={() => {
                  onStageChange(stage);
                  setOpen(false);
                  if (stage === "Others") {
                    setTimeout(() => customInputRef.current?.focus(), 20);
                  }
                }}
              >
                <span>{stage}</span>
                {isSelected ? <Check size={13} /> : null}
              </button>
            );
          })}
        </div>
      ) : null}

      {stageValue === "Others" ? (
        <input
          ref={customInputRef}
          type="text"
          className="admin-fb-stage-custom-input"
          placeholder="Enter custom stage..."
          maxLength={60}
          value={customStageValue}
          onChange={(e) => onCustomChange(e.target.value)}
          aria-label="Custom interview stage"
        />
      ) : null}
    </div>
  );
};

const HalfStarSelector = ({ value, onChange, label }) => {
  const [hoverVal, setHoverVal] = useState(null);
  const displayVal = hoverVal ?? value;

  return (
    <div
      className="admin-fb-stars"
      role="radiogroup"
      aria-label={`${label} rating`}
      onMouseLeave={() => setHoverVal(null)}
    >
      {[1, 2, 3, 4, 5].map((starIndex) => {
        const fillPercent = Math.max(0, Math.min(1, displayVal - (starIndex - 1))) * 100;
        const leftVal = starIndex - 0.5;
        const rightVal = starIndex;

        return (
          <span key={starIndex} className="admin-fb-star-cell">
            <span className="admin-fb-star-bg" aria-hidden="true">
              <Star size={15} />
            </span>
            <span
              className="admin-fb-star-fill"
              style={{ width: `${fillPercent}%` }}
              aria-hidden="true"
            >
              <Star size={15} fill="currentColor" />
            </span>
            <button
              type="button"
              className="admin-fb-star-half is-left"
              onMouseEnter={() => setHoverVal(leftVal)}
              onClick={() => onChange(leftVal)}
              aria-label={`Set ${label} to ${leftVal} out of 5`}
            />
            <button
              type="button"
              className="admin-fb-star-half is-right"
              onMouseEnter={() => setHoverVal(rightVal)}
              onClick={() => onChange(rightVal)}
              aria-label={`Set ${label} to ${rightVal} out of 5`}
            />
          </span>
        );
      })}
    </div>
  );
};

const InterviewFeedback = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialInterviewIdParam = Number(searchParams.get("interviewId") || 0);

  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [activeKey, setActiveKey] = useState("");
  const activeKeyRef = useRef("");

  useEffect(() => {
    activeKeyRef.current = activeKey;
  }, [activeKey]);

  // Active evaluation form state
  const [formState, setFormState] = useState(() => buildDraftFromRecord(null));
  const [newStrength, setNewStrength] = useState("");
  const [newImprovement, setNewImprovement] = useState("");
  const [savingMode, setSavingMode] = useState("");
  const [notice, setNotice] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [pendingSwitchRecord, setPendingSwitchRecord] = useState(null);

  const unsavedModalRef = useRef(null);
  const unsavedCancelRef = useRef(null);
  const deleteModalRef = useRef(null);
  const deleteCancelRef = useRef(null);

  useModalFocus({
    isOpen: Boolean(pendingSwitchRecord),
    onClose: () => setPendingSwitchRecord(null),
    modalRef: unsavedModalRef,
    initialFocusRef: unsavedCancelRef,
  });

  useModalFocus({
    isOpen: Boolean(deleteTarget),
    onClose: () => {
      if (savingMode !== "delete") setDeleteTarget(null);
    },
    modalRef: deleteModalRef,
    initialFocusRef: deleteCancelRef,
    disableEscape: savingMode === "delete",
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

  const fetchFeedbackWorkspace = useCallback(async () => {
    const headers = getHeaders();
    if (!headers) return;

    try {
      setLoading(true);
      const [fbRes, intRes] = await Promise.allSettled([
        fetch(FEEDBACK_ALL_API, { headers }),
        fetch(INTERVIEWS_API, { headers }),
      ]);

      if (
        (fbRes.status === "fulfilled" && fbRes.value.status === 401) ||
        (intRes.status === "fulfilled" && intRes.value.status === 401)
      ) {
        navigate("/admin-login");
        return;
      }

      const fbRaw =
        fbRes.status === "fulfilled" && fbRes.value.ok
          ? await fbRes.value.json().catch(() => [])
          : [];
      const intRaw =
        intRes.status === "fulfilled" && intRes.value.ok
          ? await intRes.value.json().catch(() => [])
          : [];

      const fbList = Array.isArray(fbRaw) ? fbRaw : fbRaw?.data || [];
      const intList = Array.isArray(intRaw) ? intRaw : intRaw?.data || [];

      const intById = new Map(intList.map((i) => [Number(i.id), i]));
      const isInterviewCompleted = (intObj) =>
        String(intObj?.status || "").trim().toLowerCase() === "completed";
      const coveredInterviewIds = new Set();

      const merged = [];
      for (const f of fbList) {
        const interviewId = Number(f.interviewId || 0);
        const linkedInt = intById.get(interviewId);
        // Strictly include feedback records only when the interview is Completed
        if (intList.length > 0 && (!linkedInt || !isInterviewCompleted(linkedInt))) {
          continue;
        }
        if (interviewId > 0) coveredInterviewIds.add(interviewId);

        const recLabel = f.isDraft
          ? "Draft"
          : normalizeRecommendation(f.recommendation || f.adminDecision || f.interviewerStatus) ||
            "Pending";

        merged.push({
          key: `fb-${f.id}`,
          feedbackId: f.id,
          interviewId: interviewId || linkedInt?.id || 0,
          candidateName: f.candidateName || linkedInt?.candidateName || "Candidate",
          candidateEmail: f.candidateEmail || linkedInt?.email || "",
          candidatePhone: f.candidatePhone || linkedInt?.phoneNumber || "",
          jobTitle: f.jobTitle || linkedInt?.jobTitle || "Role",
          managerName: f.managerName || linkedInt?.interviewer || "Interviewer",
          managerEmail: f.managerEmail || linkedInt?.interviewerEmail || "",
          interviewDate: f.interviewDate || linkedInt?.interviewDate || linkedInt?.scheduledAt || f.createdAt,
          interviewTime: f.interviewTime || linkedInt?.interviewTime || "",
          interviewStatus: linkedInt?.status || "Completed",
          interviewStage: f.interviewStage || "Technical Round",
          rating: f.rating ?? 4,
          overallScore: f.overallScore ?? f.rating ?? 4,
          technicalRating: f.technicalRating,
          problemSolvingRating: f.problemSolvingRating,
          communicationRating: f.communicationRating,
          culturalFitRating: f.culturalFitRating,
          keyStrengths: f.keyStrengths,
          areasForImprovement: f.areasForImprovement,
          comments: f.comments || "",
          recommendation: f.recommendation,
          adminDecision: f.adminDecision,
          interviewerStatus: f.interviewerStatus,
          isDraft: Boolean(f.isDraft),
          badgeLabel: recLabel,
          createdAt: f.createdAt,
        });
      }

      // Add only Completed interviews awaiting evaluation so incomplete candidates cannot be evaluated early
      for (const interview of intList) {
        const intId = Number(interview.id);
        if (coveredInterviewIds.has(intId) || !isInterviewCompleted(interview)) continue;

        merged.push({
          key: `int-${intId}`,
          feedbackId: null,
          interviewId: intId,
          candidateName: interview.candidateName || "Candidate",
          candidateEmail: interview.email || "",
          candidatePhone: interview.phoneNumber || "",
          jobTitle: interview.jobTitle || "Role",
          managerName: interview.interviewer || "Interviewer",
          managerEmail: interview.interviewerEmail || "",
          interviewDate: interview.interviewDate || interview.scheduledAt,
          interviewTime: interview.interviewTime || "",
          interviewStatus: interview.status || "Completed",
          interviewStage: "Technical Round",
          rating: 4,
          overallScore: 4.0,
          technicalRating: 4.0,
          problemSolvingRating: 4.0,
          communicationRating: 4.0,
          culturalFitRating: 4.0,
          keyStrengths: "",
          areasForImprovement: "",
          comments: "",
          recommendation: "",
          adminDecision: "",
          interviewerStatus: "",
          isDraft: false,
          badgeLabel: "Pending",
          createdAt: interview.createdAt || interview.scheduledAt,
        });
      }

      setRecords(merged);

      const requestedInterview =
        initialInterviewIdParam > 0 ? intById.get(initialInterviewIdParam) : null;
      if (requestedInterview && !isInterviewCompleted(requestedInterview)) {
        setNotice({
          type: "error",
          message: `${requestedInterview.candidateName || "This candidate"}'s interview has not been completed yet.`,
        });
      }

      if (merged.length > 0) {
        const preferred =
          (initialInterviewIdParam > 0 &&
            merged.find((r) => r.interviewId === initialInterviewIdParam)) ||
          merged.find((r) => r.key === activeKeyRef.current) ||
          merged[0];
        setActiveKey(preferred.key);
        setFormState(buildDraftFromRecord(preferred));
      } else {
        setActiveKey("");
        setFormState(buildDraftFromRecord(null));
      }
    } catch (err) {
      console.error("Feedback fetch error:", err);
      setNotice({ type: "error", message: "Unable to load interview evaluations." });
    } finally {
      setLoading(false);
    }
  }, [getHeaders, navigate, initialInterviewIdParam]);

  useEffect(() => {
    fetchFeedbackWorkspace();
  }, [fetchFeedbackWorkspace]);

  useEffect(() => {
    if (!notice) return undefined;
    const t = setTimeout(() => setNotice(null), 4500);
    return () => clearTimeout(t);
  }, [notice]);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((rec) => {
      if (statusFilter !== "All" && rec.badgeLabel.toLowerCase() !== statusFilter.toLowerCase()) {
        return false;
      }
      if (q) {
        const hay = `${rec.candidateName} ${rec.jobTitle} ${rec.managerName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [records, searchQuery, statusFilter]);

  const activeRecord = useMemo(() => {
    if (filteredRecords.length === 0) return null;
    return filteredRecords.find((r) => r.key === activeKey) || filteredRecords[0];
  }, [filteredRecords, activeKey]);

  const isDirty = useMemo(() => {
    if (!activeRecord) return false;
    return JSON.stringify(formState) !== JSON.stringify(buildDraftFromRecord(activeRecord));
  }, [activeRecord, formState]);

  const applyRecordSelection = (rec) => {
    setActiveKey(rec.key);
    setFormState(buildDraftFromRecord(rec));
    setNewStrength("");
    setNewImprovement("");
    setNotice(null);
    setPendingSwitchRecord(null);
  };

  const handleSelectRecord = (rec) => {
    if (!rec || rec.key === activeRecord?.key) return;
    if (isDirty) {
      setPendingSwitchRecord(rec);
      return;
    }
    applyRecordSelection(rec);
  };

  // Live Overall Score calculation
  const overallScore = useMemo(() => {
    const { technical, problemSolving, communication, culturalFit } = formState.scores;
    const avg = (technical + problemSolving + communication + culturalFit) / 4;
    return Math.round(avg * 10) / 10;
  }, [formState.scores]);

  const verdict = useMemo(() => getVerdictMeta(overallScore), [overallScore]);

  // SVG Donut ring geometry
  const ringRadius = 46;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringProgress = Math.max(0, Math.min(1, overallScore / 5)) * ringCircumference;

  const updateCompetencyScore = (key, nextVal) => {
    setFormState((prev) => ({
      ...prev,
      scores: {
        ...prev.scores,
        [key]: nextVal,
      },
    }));
  };

  const addBullet = (listKey, value, clearFn) => {
    const text = value.trim();
    if (!text) return;
    setFormState((prev) => ({
      ...prev,
      [listKey]: [...prev[listKey], text],
    }));
    clearFn("");
  };

  const removeBullet = (listKey, index) => {
    setFormState((prev) => ({
      ...prev,
      [listKey]: prev[listKey].filter((_, idx) => idx !== index),
    }));
  };

  const handleSaveEvaluation = async (isDraft) => {
    if (!activeRecord) return;

    if (String(activeRecord.interviewStatus || "").trim().toLowerCase() !== "completed") {
      setNotice({
        type: "error",
        message: "This candidate's interview has not been completed yet.",
      });
      return;
    }

    const resolvedStage =
      formState.interviewStage === "Others"
        ? formState.customStage.trim()
        : formState.interviewStage;

    if (!isDraft) {
      if (formState.interviewStage === "Others" && !resolvedStage) {
        setNotice({ type: "error", message: "Please enter a custom Interview Stage before submitting." });
        return;
      }
      if (!formState.comments.trim()) {
        setNotice({ type: "error", message: "Please enter Interviewer Comments before submitting." });
        return;
      }
      if (!formState.recommendation) {
        setNotice({ type: "error", message: "Please select a Recommendation before submitting." });
        return;
      }
    }

    const headers = getHeaders();
    if (!headers) return;

    try {
      setSavingMode(isDraft ? "draft" : "submit");
      setNotice(null);

      const res = await fetch(FEEDBACK_SAVE_API, {
        method: "POST",
        headers,
        body: JSON.stringify({
          feedbackId: formState.feedbackId,
          interviewId: activeRecord.interviewId,
          interviewStage: resolvedStage || "Technical Round",
          technicalRating: formState.scores.technical,
          problemSolvingRating: formState.scores.problemSolving,
          communicationRating: formState.scores.communication,
          culturalFitRating: formState.scores.culturalFit,
          overallScore,
          keyStrengths: formState.strengths.join("\n"),
          areasForImprovement: formState.improvements.join("\n"),
          comments: formState.comments.trim(),
          recommendation: formState.recommendation,
          isDraft,
        }),
      });

      const raw = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(raw?.message || "Unable to save interview feedback.");
      }

      setNotice({
        type: "success",
        message: isDraft
          ? "Evaluation draft saved."
          : `Feedback submitted (${formState.recommendation}).`,
      });
      await fetchFeedbackWorkspace();
    } catch (err) {
      console.error("Save evaluation error:", err);
      setNotice({ type: "error", message: err.message || "Failed to save evaluation." });
    } finally {
      setSavingMode("");
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget?.feedbackId) return;
    const headers = getHeaders();
    if (!headers) return;

    try {
      setSavingMode("delete");
      const res = await fetch(`${FEEDBACK_BASE_API}/${deleteTarget.feedbackId}`, {
        method: "DELETE",
        headers,
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Delete failed");
      }

      setDeleteTarget(null);
      setNotice({ type: "success", message: "Feedback record deleted." });
      await fetchFeedbackWorkspace();
    } catch (err) {
      console.error("Delete feedback error:", err);
      setNotice({ type: "error", message: err.message || "Unable to delete feedback." });
    } finally {
      setSavingMode("");
    }
  };

  return (
    <div className="admin-fb-page">
      {/* Top Header + Breadcrumb */}
      <header className="admin-fb-header">
        <div className="admin-fb-title-group">
          <span className="admin-fb-title-icon" aria-hidden="true">
            <ClipboardCheck size={24} />
          </span>
          <div>
            <h1>Interview Feedback</h1>
            <p>Provide a structured evaluation, add your comments and share your recommendation.</p>
          </div>
        </div>

        <nav className="admin-fb-breadcrumb" aria-label="Breadcrumb">
          <button type="button" onClick={() => navigate("/admin")} aria-label="Dashboard">
            <Home size={14} aria-hidden="true" />
          </button>
          <ChevronRight size={14} aria-hidden="true" />
          <button type="button" onClick={() => navigate("/admin/interviews")}>
            Interviews
          </button>
          <ChevronRight size={14} aria-hidden="true" />
          <span>Interview Feedback</span>
        </nav>
      </header>

      {/* Candidate / Evaluation Switcher Toolbar */}
      <div className="admin-fb-switcher-bar">
        <div className="admin-fb-search-box">
          <Search size={15} aria-hidden="true" />
          <input
            type="search"
            placeholder="Search candidate, role, or interviewer..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search interview feedback"
          />
        </div>

        <div className="admin-fb-filter-pills" role="tablist" aria-label="Filter evaluations">
          {["All", "Strong Hire", "Hire", "Hold", "Reject", "Draft", "Pending"].map((pill) => (
            <button
              key={pill}
              type="button"
              role="tab"
              aria-selected={statusFilter === pill}
              className={`admin-fb-filter-pill ${statusFilter === pill ? "is-active" : ""}`}
              onClick={() => setStatusFilter(pill)}
            >
              {pill}
            </button>
          ))}
        </div>

        {records.length > 0 ? (
          <CandidateSwitcherDropdown
            candidates={filteredRecords}
            activeRecord={activeRecord}
            onSelect={handleSelectRecord}
          />
        ) : null}
      </div>

      {/* Inline Toast */}
      {notice ? (
        <div role="status" aria-live="polite" className={`admin-fb-toast is-${notice.type}`}>
          <span>{notice.message}</span>
          <button type="button" onClick={() => setNotice(null)} aria-label="Dismiss notification">
            <X size={14} />
          </button>
        </div>
      ) : null}

      {loading ? (
        <div className="admin-fb-loading-card" aria-busy="true">
          Loading interview evaluations...
        </div>
      ) : !activeRecord ? (
        <div className="admin-fb-empty-card">
          <ClipboardCheck size={30} aria-hidden="true" />
          <h3>No matching interview feedback</h3>
          <p>
            {records.length === 0
              ? "Only interviews marked as Completed appear here. Complete an interview first to submit feedback."
              : "Try clearing your search or status filter."}
          </p>
        </div>
      ) : (
        <>
          {/* Candidate Context Banner */}
          <section className="admin-fb-candidate-banner" aria-label="Candidate summary">
            <div className="admin-fb-banner-id">
              <div className="admin-fb-avatar">{getInitials(activeRecord.candidateName)}</div>
              <div className="admin-fb-banner-contact">
                <h2>{activeRecord.candidateName}</h2>
                {activeRecord.candidateEmail ? (
                  <a href={`mailto:${activeRecord.candidateEmail}`}>
                    <Mail size={13} aria-hidden="true" />
                    <span>{activeRecord.candidateEmail}</span>
                  </a>
                ) : null}
                {activeRecord.candidatePhone ? (
                  <a href={`tel:${activeRecord.candidatePhone}`}>
                    <Phone size={13} aria-hidden="true" />
                    <span>{activeRecord.candidatePhone}</span>
                  </a>
                ) : null}
              </div>
            </div>

            <div className="admin-fb-banner-meta">
              <div className="admin-fb-meta-item">
                <span className="admin-fb-meta-label">
                  <Briefcase size={15} aria-hidden="true" />
                  <span>Job Role</span>
                </span>
                <strong>{activeRecord.jobTitle}</strong>
              </div>

              <div className="admin-fb-meta-item">
                <span className="admin-fb-meta-label">
                  <Layers size={15} aria-hidden="true" />
                  <span>Interview Stage</span>
                </span>
                <StageSelector
                  stageValue={formState.interviewStage}
                  customStageValue={formState.customStage}
                  onStageChange={(nextStage) =>
                    setFormState((prev) => ({ ...prev, interviewStage: nextStage }))
                  }
                  onCustomChange={(nextCustom) =>
                    setFormState((prev) => ({ ...prev, customStage: nextCustom }))
                  }
                />
              </div>

              <div className="admin-fb-meta-item">
                <span className="admin-fb-meta-label">
                  <CalendarDays size={15} aria-hidden="true" />
                  <span>Interview Date &amp; Time</span>
                </span>
                <strong>
                  {formatDateTimeDisplay(activeRecord.interviewDate, activeRecord.interviewTime)}
                </strong>
              </div>

              <div className="admin-fb-meta-item">
                <span className="admin-fb-meta-label">
                  <User size={15} aria-hidden="true" />
                  <span>Interviewer</span>
                </span>
                <div className="admin-fb-interviewer-chip">
                  <span className="admin-fb-interviewer-initials">
                    {getInitials(activeRecord.managerName)}
                  </span>
                  <strong>{activeRecord.managerName}</strong>
                </div>
              </div>
            </div>

            {activeRecord.feedbackId ? (
              <button
                type="button"
                className="admin-fb-delete-icon-btn"
                onClick={() => setDeleteTarget(activeRecord)}
                title="Delete feedback record"
                aria-label="Delete feedback record"
              >
                <Trash2 size={15} />
              </button>
            ) : null}
          </section>

          {/* Middle Row: Overall Evaluation + Competency Summary */}
          <section className="admin-fb-mid-grid">
            <article className="admin-fb-overall-card">
              <h2>Overall Evaluation</h2>
              <div className="admin-fb-overall-body">
                <div className="admin-fb-ring-wrap">
                  <svg viewBox="0 0 116 116" className="admin-fb-ring-svg" aria-hidden="true">
                    <defs>
                      <linearGradient id="pirnavOverallRing" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#34d399" />
                        <stop offset="100%" stopColor="#5eead4" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="58"
                      cy="58"
                      r={ringRadius}
                      fill="none"
                      stroke="rgba(255,255,255,0.16)"
                      strokeWidth="10"
                    />
                    <circle
                      cx="58"
                      cy="58"
                      r={ringRadius}
                      fill="none"
                      stroke="url(#pirnavOverallRing)"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={`${ringProgress} ${ringCircumference}`}
                      transform="rotate(-90 58 58)"
                      style={{ transition: "stroke-dasharray 240ms ease" }}
                    />
                  </svg>
                  <div className="admin-fb-ring-value">
                    <strong>{overallScore.toFixed(1)}</strong>
                    <span>/5</span>
                  </div>
                </div>

                <div className="admin-fb-verdict-copy">
                  <span className="admin-fb-verdict-pill">
                    <CheckCircle2 size={14} aria-hidden="true" />
                    <span>{verdict.label}</span>
                  </span>
                  <p>{verdict.summary}</p>
                </div>
              </div>
            </article>

            <article className="admin-fb-panel">
              <div className="admin-fb-guide-head">
                <h2 className="admin-fb-panel-title">Scoring Guide (1–5 Scale)</h2>
                {isDirty ? (
                  <span className="admin-fb-unsaved-pill">Unsaved changes</span>
                ) : null}
              </div>
              <div className="admin-fb-rubric-grid">
                {[
                  { score: "5", label: "Exceptional", desc: "Far exceeds expectations; sets a high bar." },
                  { score: "4", label: "Strong", desc: "Consistently exceeds core role expectations." },
                  { score: "3", label: "Meets Bar", desc: "Solid, capable performance across requirements." },
                  { score: "2", label: "Below Bar", desc: "Noticeable gaps requiring coaching or support." },
                  { score: "1", label: "Needs Work", desc: "Does not meet baseline role requirements." },
                ].map((tier) => (
                  <div key={tier.score} className="admin-fb-rubric-item">
                    <span className="admin-fb-rubric-badge">{tier.score}</span>
                    <div>
                      <strong>{tier.label}</strong>
                      <small>{tier.desc}</small>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </section>

          {/* Bottom Row: Detailed Evaluation + Comments & Recommendation */}
          <section className="admin-fb-bottom-grid">
            <article className="admin-fb-panel">
              <h2 className="admin-fb-panel-title">Detailed Evaluation</h2>

              <div className="admin-fb-detail-grid">
                {COMPETENCIES.map((comp) => {
                  const Icon = comp.icon;
                  const val = formState.scores[comp.key];
                  const pct = Math.max(0, Math.min(100, (val / 5) * 100));
                  return (
                    <div key={comp.key} className="admin-fb-rating-tile">
                      <div className="admin-fb-rating-tile-top">
                        <div className="admin-fb-tile-left">
                          <span className="admin-fb-comp-icon" aria-hidden="true">
                            <Icon size={17} />
                          </span>
                          <div>
                            <h3>{comp.label}</h3>
                            <small>{comp.subtitle}</small>
                          </div>
                        </div>

                        <div className="admin-fb-tile-right">
                          <strong>{val.toFixed(1)}/5</strong>
                          <HalfStarSelector
                            value={val}
                            onChange={(nextVal) => updateCompetencyScore(comp.key, nextVal)}
                            label={comp.label}
                          />
                        </div>
                      </div>

                      <div className="admin-fb-progress-track" aria-hidden="true">
                        <div
                          className="admin-fb-progress-fill"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="admin-fb-notes-split">
                <div className="admin-fb-bullet-card is-strengths">
                  <h3>
                    <Target size={16} aria-hidden="true" />
                    <span>Key Strengths</span>
                  </h3>

                  <ul className="admin-fb-bullet-list">
                    {formState.strengths.map((item, idx) => (
                      <li key={`str-${idx}`}>
                        <Check size={14} className="is-green" aria-hidden="true" />
                        <span>{item}</span>
                        <button
                          type="button"
                          onClick={() => removeBullet("strengths", idx)}
                          aria-label={`Remove strength ${item}`}
                        >
                          <X size={12} />
                        </button>
                      </li>
                    ))}
                  </ul>

                  <div className="admin-fb-add-bullet">
                    <input
                      type="text"
                      placeholder="Add key strength..."
                      value={newStrength}
                      onChange={(e) => setNewStrength(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addBullet("strengths", newStrength, setNewStrength);
                        }
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => addBullet("strengths", newStrength, setNewStrength)}
                      aria-label="Add strength"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <div className="admin-fb-bullet-card is-improvements">
                  <h3>
                    <TrendingUp size={16} aria-hidden="true" />
                    <span>Areas for Improvement</span>
                  </h3>

                  <ul className="admin-fb-bullet-list">
                    {formState.improvements.map((item, idx) => (
                      <li key={`imp-${idx}`}>
                        <Circle size={12} className="is-amber" aria-hidden="true" />
                        <span>{item}</span>
                        <button
                          type="button"
                          onClick={() => removeBullet("improvements", idx)}
                          aria-label={`Remove improvement ${item}`}
                        >
                          <X size={12} />
                        </button>
                      </li>
                    ))}
                  </ul>

                  <div className="admin-fb-add-bullet">
                    <input
                      type="text"
                      placeholder="Add area for improvement..."
                      value={newImprovement}
                      onChange={(e) => setNewImprovement(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addBullet("improvements", newImprovement, setNewImprovement);
                        }
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => addBullet("improvements", newImprovement, setNewImprovement)}
                      aria-label="Add improvement area"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </article>

            <div className="admin-fb-right-col">
              <article className="admin-fb-panel admin-fb-decision-panel">
                <div className="admin-fb-field-block">
                  <label htmlFor="admin-fb-comments">
                    Interviewer Comments <span>*</span>
                  </label>
                  <textarea
                    id="admin-fb-comments"
                    rows={5}
                    maxLength={500}
                    placeholder="Share structured observations on technical execution, problem solving, communication, and team fit..."
                    value={formState.comments}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, comments: e.target.value }))
                    }
                  />
                  <div className="admin-fb-char-count">{formState.comments.length} / 500</div>
                </div>

                <div className="admin-fb-field-block">
                  <span className="admin-fb-field-label">
                    Recommendation <span>*</span>
                  </span>
                  <div className="admin-fb-rec-grid">
                    {RECOMMENDATION_OPTIONS.map((opt) => {
                      const Icon = opt.icon;
                      const isSelected = formState.recommendation === opt.key;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          className={`admin-fb-rec-pill is-${opt.tone} ${
                            isSelected ? "is-selected" : ""
                          }`}
                          onClick={() =>
                            setFormState((prev) => ({ ...prev, recommendation: opt.key }))
                          }
                          aria-pressed={isSelected}
                        >
                          <Icon size={15} aria-hidden="true" />
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </article>

              <div className="admin-fb-submit-row">
                <button
                  type="button"
                  className="admin-fb-draft-btn"
                  onClick={() => handleSaveEvaluation(true)}
                  disabled={Boolean(savingMode)}
                >
                  <Save size={16} aria-hidden="true" />
                  <span>{savingMode === "draft" ? "Saving..." : "Save Draft"}</span>
                </button>

                <button
                  type="button"
                  className="admin-fb-submit-btn"
                  onClick={() => handleSaveEvaluation(false)}
                  disabled={Boolean(savingMode)}
                >
                  <Send size={16} aria-hidden="true" />
                  <span>{savingMode === "submit" ? "Submitting..." : "Submit Feedback"}</span>
                </button>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Unsaved Changes Confirmation Modal */}
      {pendingSwitchRecord ? (
        <div className="modal-overlay" onClick={() => setPendingSwitchRecord(null)}>
          <div
            ref={unsavedModalRef}
            className="modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="fb-unsaved-title"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="fb-unsaved-title">Unsaved Feedback Changes</h3>
            <p>
              You have unsaved evaluation changes for{" "}
              <strong>{activeRecord?.candidateName}</strong>. Discard them and switch to{" "}
              <strong>{pendingSwitchRecord.candidateName}</strong>?
            </p>
            <div className="modal-actions">
              <button
                ref={unsavedCancelRef}
                type="button"
                className="job-modal-cancel-btn"
                onClick={() => setPendingSwitchRecord(null)}
              >
                Stay Here
              </button>
              <button
                type="button"
                className="delete-btn job-modal-action-btn"
                onClick={() => applyRecordSelection(pendingSwitchRecord)}
              >
                Discard &amp; Switch
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Delete Confirmation Modal */}
      {deleteTarget ? (
        <div
          className="modal-overlay"
          onClick={() => {
            if (savingMode !== "delete") setDeleteTarget(null);
          }}
        >
          <div
            ref={deleteModalRef}
            className="modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="fb-delete-title"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="fb-delete-title">Delete Interview Feedback</h3>
            <p>
              Are you sure you want to delete feedback for{" "}
              <strong>{deleteTarget.candidateName}</strong>?
            </p>
            <div className="modal-actions">
              <button
                ref={deleteCancelRef}
                type="button"
                className="job-modal-cancel-btn"
                onClick={() => setDeleteTarget(null)}
                disabled={savingMode === "delete"}
              >
                Cancel
              </button>
              <button
                type="button"
                className="delete-btn job-modal-action-btn"
                onClick={handleDeleteConfirm}
                disabled={savingMode === "delete"}
              >
                {savingMode === "delete" ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default InterviewFeedback;
