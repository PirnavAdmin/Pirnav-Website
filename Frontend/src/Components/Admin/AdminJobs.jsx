import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useModalFocus } from "../../hooks/useModalFocus";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bold,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clock,
  Code2,
  Eye,
  FileText,
  Home,
  Info,
  Italic,
  Layers,
  List,
  ListOrdered,
  MapPin,
  Monitor,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  Send,
  Smartphone,
  Trash2,
  Underline,
  Wallet,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./Admin.css";
import "./AdminJobsWorkspace.css";
import logo from "../../assets/logo.png";
import { buildApiUrl } from "../../config/api";
import {
  formatDeadlineDate,
  formatJobTypeLabel,
  renderSafeFormattedText,
  splitJobResponsibilities,
  splitJobSkills,
  toDateInputValue,
} from "../Dashboard/jobUtils";

const API_BASE = buildApiUrl("Jobs");

const departmentOptions = [
  "Engineering",
  "QA & Testing",
  "Product & Design",
  "HR & Operations",
  "Data & AI",
  "Sales & Marketing",
  "Support & Delivery",
];

const locationOptions = [
  "Hyderabad",
  "Vijayawada",
  "Tirupati",
  "Bengaluru",
  "Remote",
  "Hybrid",
];

const experienceOptions = [
  "Fresher",
  "0 – 1 Years",
  "1 – 3 Years",
  "2 – 5 Years",
  "3 – 6 Years",
  "4 – 8 Years",
  "5 – 10 Years",
  "10+ Years",
];

const salaryOptions = [
  "Negotiable",
  "₹3,00,000 – ₹6,00,000 LPA",
  "₹6,00,000 – ₹10,00,000 LPA",
  "₹10,00,000 – ₹15,00,000 LPA",
  "₹12,00,000 – ₹18,00,000 LPA",
  "₹18,00,000+ LPA",
];

const initialJobForm = {
  jobTitle: "",
  department: "Engineering",
  workLocation: "Hyderabad",
  jobType: "full-time",
  status: "open",
  experience: "2 – 5 Years",
  ctc: "₹6,00,000 – ₹10,00,000 LPA",
  highestQualification: "Any Graduate",
  jobDescription: "",
  keyResponsibilities: "",
  mandatorySkills: "",
  applicationDeadline: "",
};

const textFieldWordLimits = {
  jobDescription: 500,
  keyResponsibilities: 500,
};

const hasLetters = (value = "") => /[A-Za-z]/.test(value);
const getWordCount = (value = "") => {
  const words = String(value || "").trim().match(/\S+/g);
  return words ? words.length : 0;
};

const getSelectOptions = (options, currentValue) => {
  const trimmedValue = String(currentValue || "").trim();
  if (!trimmedValue || options.includes(trimmedValue)) {
    return options;
  }
  return [trimmedValue, ...options];
};

const validateJobField = (name, value, targetStatus = "open") => {
  const trimmed = String(value || "").trim();
  const isDraft = targetStatus === "draft";

  switch (name) {
    case "jobTitle":
      if (!trimmed || trimmed.length < 3 || trimmed.length > 150 || !hasLetters(trimmed)) {
        return "Enter a valid job title (3–150 characters)";
      }
      return "";
    case "workLocation":
      if (!trimmed || trimmed.length < 2 || trimmed.length > 120 || !hasLetters(trimmed)) {
        return "Select or enter a valid work location";
      }
      return "";
    case "jobType":
      if (
        !["full-time", "part-time", "hybrid", "remote", "contract", "internship"].includes(
          trimmed.toLowerCase()
        )
      ) {
        return "Select a valid employment type";
      }
      return "";
    case "experience":
      if (!trimmed) {
        return "Select an experience level";
      }
      return "";
    case "jobDescription":
      if (!trimmed || trimmed.length < 20 || !hasLetters(trimmed)) {
        return "Enter a job description (at least 20 characters)";
      }
      if (trimmed.length > 5000 || getWordCount(trimmed) > textFieldWordLimits.jobDescription) {
        return `Job description must be ${textFieldWordLimits.jobDescription} words or less`;
      }
      return "";
    case "keyResponsibilities":
      if (!isDraft && (!trimmed || trimmed.length < 15 || !hasLetters(trimmed))) {
        return "Enter key responsibilities before publishing";
      }
      if (trimmed.length > 5000 || getWordCount(trimmed) > textFieldWordLimits.keyResponsibilities) {
        return `Key responsibilities must be ${textFieldWordLimits.keyResponsibilities} words or less`;
      }
      return "";
    case "mandatorySkills":
      if (!trimmed || splitJobSkills(trimmed).length === 0) {
        return "Add at least one required skill";
      }
      if (trimmed.length > 1500) {
        return "Required skills list is too long";
      }
      return "";
    case "applicationDeadline":
      if (!isDraft && !trimmed) {
        return "Select an application deadline to publish";
      }
      return "";
    default:
      return "";
  }
};

const validateJobForm = (values, targetStatus) =>
  Object.fromEntries(
    Object.keys(values).map((key) => [key, validateJobField(key, values[key], targetStatus)])
  );

const parseApiErrorMessage = (data) => {
  if (!data) return "Operation failed. Please check the fields and try again.";
  if (typeof data.message === "string" && data.message.trim()) return data.message;
  if (data.errors && typeof data.errors === "object") {
    const firstMsg = Object.values(data.errors).flat().find(Boolean);
    if (firstMsg) return String(firstMsg);
  }
  return "Operation failed. Please check the highlighted fields.";
};

const guidelinesList = [
  {
    title: "Clear Job Title & Department",
    text: "Use recognizable role titles (e.g., React Developer, QA Automation Engineer) and map the right department so candidates filter roles easily.",
  },
  {
    title: "Concise Summary for Cards",
    text: "Keep the opening two sentences of Job Description crisp — those first 135 characters appear on the Careers listing cards.",
  },
  {
    title: "Bulleted Key Responsibilities",
    text: "Put one responsibility per line or use the bullet toolbar. Each line renders cleanly as a structured bullet point on the job page.",
  },
  {
    title: "Focused Required Skill Chips",
    text: "Add 4–6 high-signal technical or domain skills using the chip input. Up to 4 skills show on Careers cards and all show inside Job Details.",
  },
];

const JobLivePreviewPanel = ({ form, skillChips, previewDevice, onDeviceChange, expanded = false }) => {
  const responsibilities = splitJobResponsibilities(form.keyResponsibilities);
  const formattedDeadline = formatDeadlineDate(form.applicationDeadline);

  return (
    <aside className={`job-preview-card ${expanded ? "is-expanded" : ""}`}>
      <div className="job-preview-topbar">
        <span className="job-preview-title">
          <Eye size={17} aria-hidden="true" />
          Live Preview
        </span>

        <div className="job-device-toggle" role="group" aria-label="Preview viewport">
          <button
            type="button"
            className={`job-device-btn ${previewDevice === "desktop" ? "active" : ""}`}
            onClick={() => onDeviceChange("desktop")}
          >
            <Monitor size={14} aria-hidden="true" />
            Desktop
          </button>
          <button
            type="button"
            className={`job-device-btn ${previewDevice === "mobile" ? "active" : ""}`}
            onClick={() => onDeviceChange("mobile")}
          >
            <Smartphone size={14} aria-hidden="true" />
            Mobile
          </button>
        </div>
      </div>

      <div className={`job-preview-canvas ${previewDevice === "mobile" ? "is-mobile" : ""}`}>
        <div className="job-preview-hero">
          <img src={logo} alt="PIRNAV" className="job-preview-logo" />
        </div>

        <div className="job-preview-body">
          <div>
            <h3 className="job-preview-role-title">
              {form.jobTitle.trim() || "Senior Full Stack Developer"}
            </h3>
          </div>

          <div className="job-preview-meta-pills">
            <span className="job-preview-pill">
              <MapPin size={12} aria-hidden="true" />
              {form.workLocation.trim() || "Hyderabad"}
            </span>
            <span className="job-preview-pill">
              <Briefcase size={12} aria-hidden="true" />
              {formatJobTypeLabel(form.jobType)}
            </span>
            <span className="job-preview-pill">
              <BarChart3 size={12} aria-hidden="true" />
              {form.experience.trim() || "4 – 8 Years"}
            </span>
            {form.ctc?.trim() ? (
              <span className="job-preview-pill">
                <Wallet size={12} aria-hidden="true" />
                {form.ctc.trim()}
              </span>
            ) : null}
          </div>

          <div className="job-preview-section">
            <h4>About the Role</h4>
            <p>
              {form.jobDescription.trim()
                ? renderSafeFormattedText(form.jobDescription)
                : "Describe the role purpose, team context, and core engineering impact candidates will drive at PIRNAV."}
            </p>
          </div>

          <div className="job-preview-section">
            <h4>Key Responsibilities</h4>
            {responsibilities.length > 0 ? (
              <ul className="job-preview-resp-list">
                {responsibilities.map((item, idx) => (
                  <li key={`${idx}-${item}`}>{renderSafeFormattedText(item)}</li>
                ))}
              </ul>
            ) : (
              <ul className="job-preview-resp-list">
                <li>Design, develop and maintain scalable web applications.</li>
                <li>Collaborate with cross-functional product and engineering teams.</li>
              </ul>
            )}
          </div>

          <div className="job-preview-section">
            <h4>Required Skills</h4>
            <div className="job-preview-skills">
              {(skillChips.length > 0 ? skillChips : ["React", "ASP.NET Core", "SQL"]).map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>

          <div className="job-preview-footer">
            <div className="job-preview-deadline">
              <CalendarDays size={18} aria-hidden="true" />
              <div>
                <small>Application Deadline</small>
                <strong>{formattedDeadline || "Select deadline"}</strong>
              </div>
            </div>
            <span className="job-preview-apply-cta">
              Apply Now <ArrowRight size={14} aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
};

const AdminJobs = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [workspaceMode, setWorkspaceMode] = useState("list");
  const [activeTab, setActiveTab] = useState("details");
  const [previewDevice, setPreviewDevice] = useState("desktop");
  const [deleteModal, setDeleteModal] = useState(false);
  const deleteModalRef = useRef(null);
  const deleteCancelRef = useRef(null);
  const [editingJob, setEditingJob] = useState(null);
  const [loading, setLoading] = useState(false);
  const [listError, setListError] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useModalFocus({
    isOpen: deleteModal,
    onClose: () => {
      if (!deleting) setDeleteModal(false);
    },
    modalRef: deleteModalRef,
    initialFocusRef: deleteCancelRef,
    disableEscape: deleting,
  });
  const [openId, setOpenId] = useState("first");
  const [serverError, setServerError] = useState("");

  const [form, setForm] = useState(initialJobForm);
  const [formErrors, setFormErrors] = useState({});
  const [formTouched, setFormTouched] = useState({});
  const [skillInput, setSkillInput] = useState("");

  const descriptionRef = useRef(null);
  const responsibilitiesRef = useRef(null);

  const skillChips = useMemo(() => splitJobSkills(form.mandatorySkills), [form.mandatorySkills]);

  const getHeaders = useCallback(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      navigate("/admin-login");
      return null;
    }
    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      "ngrok-skip-browser-warning": "true",
    };
  }, [navigate]);

  const fetchJobs = useCallback(async () => {
    try {
      setLoading(true);
      setListError("");
      const headers = getHeaders();
      if (!headers) return null;
      const res = await fetch(API_BASE, { headers });
      if (res.status === 401) {
        navigate("/admin-login");
        return null;
      }
      if (!res.ok) throw new Error("Unable to load job openings. Please try again.");
      const data = await res.json();
      const nextJobs = Array.isArray(data) ? data : [];
      setJobs(nextJobs);
      return nextJobs;
    } catch (error) {
      console.error(error);
      setListError(error?.message || "Unable to load job openings. Please try again.");
      return null;
    } finally {
      setLoading(false);
    }
  }, [getHeaders, navigate]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  useEffect(() => {
    if (!deleteModal) return undefined;
    const handleEscape = (e) => {
      if (e.key === "Escape" && !deleting) {
        setDeleteModal(false);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [deleteModal, deleting]);

  const openCreate = () => {
    setEditingJob(null);
    setForm(initialJobForm);
    setFormErrors({});
    setFormTouched({});
    setSkillInput("");
    setServerError("");
    setActiveTab("details");
    setWorkspaceMode("editor");
  };

  const openEdit = (job) => {
    setEditingJob(job);
    setForm({
      jobTitle: job.jobTitle || "",
      department: job.department || "Engineering",
      workLocation: job.workLocation || "Hyderabad",
      jobType: (job.jobType || "full-time").toLowerCase(),
      status: (job.status || "open").toLowerCase(),
      experience: job.experience || "2 – 5 Years",
      ctc: job.ctc || "",
      highestQualification: job.highestQualification || "Any Graduate",
      jobDescription: job.jobDescription || "",
      keyResponsibilities: job.keyResponsibilities || job.responsibilities || "",
      mandatorySkills: job.mandatorySkills || "",
      applicationDeadline: toDateInputValue(job.applicationDeadline),
    });
    setFormErrors({});
    setFormTouched({});
    setSkillInput("");
    setServerError("");
    setActiveTab("details");
    setWorkspaceMode("editor");
  };

  const returnToList = () => {
    setWorkspaceMode("list");
    setEditingJob(null);
    setFormErrors({});
    setFormTouched({});
    setServerError("");
  };

  const updateField = (field, value) => {
    const nextForm = { ...form, [field]: value };
    setForm(nextForm);
    setServerError("");
    if (formTouched[field]) {
      setFormErrors((current) => ({
        ...current,
        [field]: validateJobField(field, value, nextForm.status),
      }));
    }
  };

  const handleFieldBlur = (field) => {
    setFormTouched((current) => ({ ...current, [field]: true }));
    setFormErrors((current) => ({
      ...current,
      [field]: validateJobField(field, form[field], form.status),
    }));
  };

  const getFieldError = (field) => (formTouched[field] ? formErrors[field] : "");

  const addSkillChip = (rawSkill = skillInput) => {
    const incoming = rawSkill
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (incoming.length === 0) return;

    const existingLower = new Set(skillChips.map((s) => s.toLowerCase()));
    const merged = [...skillChips];
    incoming.forEach((item) => {
      if (!existingLower.has(item.toLowerCase())) {
        existingLower.add(item.toLowerCase());
        merged.push(item);
      }
    });

    const joined = merged.join(", ");
    setSkillInput("");
    setFormTouched((prev) => ({ ...prev, mandatorySkills: true }));
    setForm((prev) => ({ ...prev, mandatorySkills: joined }));
    setFormErrors((prev) => ({
      ...prev,
      mandatorySkills: validateJobField("mandatorySkills", joined, form.status),
    }));
  };

  const removeSkillChip = (skillToRemove) => {
    const remaining = skillChips.filter((item) => item !== skillToRemove);
    const joined = remaining.join(", ");
    setFormTouched((prev) => ({ ...prev, mandatorySkills: true }));
    setForm((prev) => ({ ...prev, mandatorySkills: joined }));
    setFormErrors((prev) => ({
      ...prev,
      mandatorySkills: validateJobField("mandatorySkills", joined, form.status),
    }));
  };

  const handleSkillKeyDown = (event) => {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      addSkillChip();
    } else if (event.key === "Backspace" && !skillInput && skillChips.length > 0) {
      removeSkillChip(skillChips[skillChips.length - 1]);
    }
  };

  const applyTextFormatting = (field, mode) => {
    const textarea = field === "jobDescription" ? descriptionRef.current : responsibilitiesRef.current;
    const currentText = form[field] || "";
    if (!textarea) return;

    const start = textarea.selectionStart ?? currentText.length;
    const end = textarea.selectionEnd ?? currentText.length;
    const selected = currentText.slice(start, end);
    let nextValue = currentText;

    if (mode === "bold" || mode === "italic" || mode === "underline") {
      const marker = mode === "bold" ? "**" : mode === "underline" ? "__" : "*";
      const inner = selected || (mode === "bold" ? "highlighted text" : "text");
      nextValue =
        currentText.slice(0, start) + `${marker}${inner}${marker}` + currentText.slice(end);
    } else if (mode === "bullet" || mode === "number") {
      const targetText = selected || "New responsibility item";
      const lines = targetText.split(/\r?\n/);
      const formatted = lines
        .map((line, idx) => {
          const clean = line.replace(/^\s*(?:[-*•]+|\d+[.)])\s*/, "").trim();
          return mode === "bullet" ? `• ${clean}` : `${idx + 1}. ${clean}`;
        })
        .join("\n");
      const prefix = start > 0 && currentText[start - 1] !== "\n" ? "\n" : "";
      nextValue = currentText.slice(0, start) + prefix + formatted + currentText.slice(end);
    }

    updateField(field, nextValue);
    window.setTimeout(() => {
      textarea.focus();
    }, 0);
  };

  const handleSave = async (targetStatus) => {
    if (saving) return;
    const resolvedStatus = targetStatus || form.status || "open";

    const nextForm = {
      ...form,
      status: resolvedStatus,
    };
    const nextErrors = validateJobForm(nextForm, resolvedStatus);
    setForm(nextForm);
    setFormErrors(nextErrors);
    setFormTouched(Object.fromEntries(Object.keys(nextForm).map((key) => [key, true])));
    setServerError("");

    if (Object.values(nextErrors).some(Boolean)) {
      setActiveTab("details");
      return;
    }

    try {
      setSaving(true);
      const headers = getHeaders();
      if (!headers) return;

      const payload = {
        jobTitle: nextForm.jobTitle.trim(),
        department: nextForm.department.trim(),
        workLocation: nextForm.workLocation.trim(),
        jobType: nextForm.jobType.trim().toLowerCase(),
        status: resolvedStatus,
        experience: nextForm.experience.trim(),
        ctc: nextForm.ctc?.trim() || "",
        highestQualification: nextForm.highestQualification?.trim() || "Any Graduate",
        jobDescription: nextForm.jobDescription.trim(),
        keyResponsibilities: nextForm.keyResponsibilities.trim(),
        mandatorySkills: nextForm.mandatorySkills.trim(),
        applicationDeadline: nextForm.applicationDeadline
          ? `${nextForm.applicationDeadline}T00:00:00Z`
          : null,
      };

      const method = editingJob ? "PUT" : "POST";
      const url = editingJob ? `${API_BASE}/${editingJob.id}` : API_BASE;
      const res = await fetch(url, {
        method,
        headers,
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setServerError(parseApiErrorMessage(data));
        return;
      }

      await fetchJobs();
      returnToList();
    } catch (error) {
      console.error(error);
      setServerError("Network error while saving the job opening.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (deleting || !editingJob?.id) return;

    const jobId = editingJob.id;
    const closeDeletedJob = async () => {
      setJobs((currentJobs) => currentJobs.filter((job) => job.id !== jobId));
      setDeleteModal(false);
      setEditingJob(null);
      await fetchJobs();
    };

    try {
      setDeleting(true);
      const headers = getHeaders();
      if (!headers) return;

      const res = await fetch(`${API_BASE}/${editingJob.id}`, {
        method: "DELETE",
        headers,
      });

      let data = null;
      try {
        data = await res.json();
      } catch {
        // ignore
      }

      if (!res.ok) {
        const latestJobs = await fetchJobs();
        if (Array.isArray(latestJobs) && !latestJobs.some((job) => job.id === jobId)) {
          setDeleteModal(false);
          setEditingJob(null);
          return;
        }
        setListError(data?.message || "Unable to delete this job opening. Please try again.");
        setDeleteModal(false);
        return;
      }

      await closeDeletedJob();
    } catch (error) {
      console.error(error);
      setListError("Unable to delete this job opening. Please try again.");
      setDeleteModal(false);
    } finally {
      setDeleting(false);
    }
  };

  const availableDepartments = useMemo(() => {
    const set = new Set(departmentOptions);
    jobs.forEach((job) => {
      if (job.department?.trim()) set.add(job.department.trim());
    });
    return Array.from(set);
  }, [jobs]);

  const statusCounts = useMemo(() => {
    const counts = { all: jobs.length, open: 0, draft: 0, closed: 0 };
    jobs.forEach((job) => {
      const deptMatch =
        departmentFilter === "all" ||
        String(job.department || "").trim().toLowerCase() ===
          departmentFilter.toLowerCase();
      if (!deptMatch) return;
      const st = String(job.status || "open").toLowerCase();
      if (st in counts) counts[st] += 1;
    });
    if (departmentFilter !== "all") {
      counts.all = counts.open + counts.draft + counts.closed;
    }
    return counts;
  }, [jobs, departmentFilter]);

  const filteredJobs = useMemo(() => {
    const term = search.trim().toLowerCase();
    return jobs.filter((job) => {
      const deptMatch =
        departmentFilter === "all" ||
        String(job.department || "").trim().toLowerCase() ===
          departmentFilter.toLowerCase();
      if (!deptMatch) return false;

      const jobStatus = String(job.status || "open").toLowerCase();
      if (statusFilter !== "all" && jobStatus !== statusFilter) return false;
      if (!term) return true;
      const hay = [job.jobTitle, job.department, job.workLocation, job.mandatorySkills]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return hay.includes(term);
    });
  }, [jobs, search, departmentFilter, statusFilter]);

  const effectiveOpenId = useMemo(() => {
    if (filteredJobs.length === 0) return null;
    if (openId === "first") return filteredJobs[0].id;
    return openId;
  }, [openId, filteredJobs]);

  const readinessChecks = [
    { label: "Job Title", ok: !validateJobField("jobTitle", form.jobTitle, "open") },
    { label: "Location & Type", ok: !validateJobField("workLocation", form.workLocation, "open") },
    { label: "Job Description", ok: !validateJobField("jobDescription", form.jobDescription, "open") },
    {
      label: "Responsibilities",
      ok: !validateJobField("keyResponsibilities", form.keyResponsibilities, "open"),
    },
    { label: "Required Skills", ok: !validateJobField("mandatorySkills", form.mandatorySkills, "open") },
    {
      label: "Application Deadline",
      ok: !validateJobField("applicationDeadline", form.applicationDeadline, "open"),
    },
  ];

  if (workspaceMode === "editor") {
    const isEditing = Boolean(editingJob);
    return (
      <div className="job-workspace">
        {/* Breadcrumb Bar */}
        <div className="job-workspace-breadcrumb">
          <div className="job-breadcrumb-trail">
            <button type="button" className="job-breadcrumb-link" onClick={() => navigate("/admin")}>
              <Home size={14} aria-hidden="true" />
            </button>
            <ChevronRight size={14} aria-hidden="true" />
            <button type="button" className="job-breadcrumb-link" onClick={returnToList}>
              Jobs
            </button>
            <ChevronRight size={14} aria-hidden="true" />
            <span className="job-breadcrumb-current">
              {isEditing ? "Edit Job" : "Post New Job"}
            </span>
          </div>

          <button type="button" className="job-back-list-btn" onClick={returnToList}>
            <ArrowLeft size={14} aria-hidden="true" />
            Back to Jobs
          </button>
        </div>

        {/* Workspace Heading */}
        <div className="job-workspace-hero-bar">
          <span className="job-workspace-badge" aria-hidden="true">
            <Briefcase size={22} />
          </span>
          <div>
            <h1>{isEditing ? "Edit Job Opening" : "Post New Job"}</h1>
            <p>
              {isEditing
                ? "Update job details, preview how candidates see it, and save or publish."
                : "Create a job opening and publish it on the PIRNAV Careers page."}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="job-workspace-tabs" role="tablist" aria-label="Job editor sections">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "details"}
            className={`job-tab-btn ${activeTab === "details" ? "active" : ""}`}
            onClick={() => setActiveTab("details")}
          >
            <FileText size={16} aria-hidden="true" />
            Job Details
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "preview"}
            className={`job-tab-btn ${activeTab === "preview" ? "active" : ""}`}
            onClick={() => setActiveTab("preview")}
          >
            <Eye size={16} aria-hidden="true" />
            Preview &amp; Publish
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "guidelines"}
            className={`job-tab-btn ${activeTab === "guidelines" ? "active" : ""}`}
            onClick={() => setActiveTab("guidelines")}
          >
            <Info size={16} aria-hidden="true" />
            Guidelines
          </button>
        </div>

        {serverError ? <div className="job-form-banner-error">{serverError}</div> : null}

        {activeTab === "details" && (
          <div className="job-workspace-grid">
            {/* Left Column: Job Information Form */}
            <section className="job-editor-card">
              <div className="job-section-title">
                <span className="job-section-bar" aria-hidden="true" />
                <span>Job Information</span>
              </div>

              <div className="job-form-two-col">
                <div className="job-field">
                  <label htmlFor="admin-job-title">
                    Job Title <span className="job-field-req">*</span>
                  </label>
                  <div
                    className={`job-input-wrap ${
                      getFieldError("jobTitle")
                        ? "is-invalid"
                        : form.jobTitle.trim().length >= 3
                        ? "is-valid"
                        : ""
                    }`}
                  >
                    <input
                      id="admin-job-title"
                      type="text"
                      placeholder="e.g. Senior Full Stack Developer"
                      value={form.jobTitle}
                      onChange={(e) => updateField("jobTitle", e.target.value)}
                      onBlur={() => handleFieldBlur("jobTitle")}
                    />
                    {!getFieldError("jobTitle") && form.jobTitle.trim().length >= 3 ? (
                      <CheckCircle2 size={16} className="job-valid-check" aria-hidden="true" />
                    ) : null}
                  </div>
                  {getFieldError("jobTitle") ? (
                    <small className="admin-inline-error">{getFieldError("jobTitle")}</small>
                  ) : null}
                </div>

                <div className="job-field">
                  <label htmlFor="admin-job-department">
                    Department <span className="job-field-req">*</span>
                  </label>
                  <div className="job-input-wrap">
                    <Code2 size={15} className="job-input-icon" aria-hidden="true" />
                    <select
                      id="admin-job-department"
                      value={form.department}
                      onChange={(e) => updateField("department", e.target.value)}
                    >
                      {getSelectOptions(departmentOptions, form.department).map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="job-form-two-col">
                <div className="job-field">
                  <label htmlFor="admin-job-location">
                    Location <span className="job-field-req">*</span>
                  </label>
                  <div
                    className={`job-input-wrap ${
                      getFieldError("workLocation") ? "is-invalid" : ""
                    }`}
                  >
                    <MapPin size={15} className="job-input-icon" aria-hidden="true" />
                    <select
                      id="admin-job-location"
                      value={form.workLocation}
                      onChange={(e) => updateField("workLocation", e.target.value)}
                      onBlur={() => handleFieldBlur("workLocation")}
                    >
                      {getSelectOptions(locationOptions, form.workLocation).map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  {getFieldError("workLocation") ? (
                    <small className="admin-inline-error">{getFieldError("workLocation")}</small>
                  ) : null}
                </div>

                <div className="job-field">
                  <label htmlFor="admin-job-type">
                    Employment Type <span className="job-field-req">*</span>
                  </label>
                  <div className="job-input-wrap">
                    <Briefcase size={15} className="job-input-icon" aria-hidden="true" />
                    <select
                      id="admin-job-type"
                      value={form.jobType}
                      onChange={(e) => updateField("jobType", e.target.value)}
                    >
                      <option value="full-time">Full-time</option>
                      <option value="part-time">Part-time</option>
                      <option value="hybrid">Hybrid</option>
                      <option value="remote">Remote</option>
                      <option value="contract">Contract</option>
                      <option value="internship">Internship</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="job-form-two-col">
                <div className="job-field">
                  <label htmlFor="admin-job-experience">
                    Experience Level <span className="job-field-req">*</span>
                  </label>
                  <div
                    className={`job-input-wrap ${
                      getFieldError("experience") ? "is-invalid" : ""
                    }`}
                  >
                    <BarChart3 size={15} className="job-input-icon" aria-hidden="true" />
                    <select
                      id="admin-job-experience"
                      value={form.experience}
                      onChange={(e) => updateField("experience", e.target.value)}
                      onBlur={() => handleFieldBlur("experience")}
                    >
                      <option value="" disabled>
                        Select Experience Level
                      </option>
                      {getSelectOptions(experienceOptions, form.experience).map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  {getFieldError("experience") ? (
                    <small className="admin-inline-error">{getFieldError("experience")}</small>
                  ) : null}
                </div>

                <div className="job-field">
                  <label htmlFor="admin-job-ctc">Salary Range</label>
                  <div className="job-input-wrap">
                    <Wallet size={15} className="job-input-icon" aria-hidden="true" />
                    <select
                      id="admin-job-ctc"
                      value={form.ctc}
                      onChange={(e) => updateField("ctc", e.target.value)}
                    >
                      <option value="">Not specified</option>
                      {getSelectOptions(salaryOptions, form.ctc).map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Side-by-Side Text Editors */}
              <div className="job-form-two-col">
                <div className="job-field">
                  <label htmlFor="admin-job-description">
                    Job Description <span className="job-field-req">*</span>
                  </label>
                  <div
                    className={`job-rich-box ${
                      getFieldError("jobDescription") ? "is-invalid" : ""
                    }`}
                  >
                    <div className="job-rich-toolbar">
                      <button
                        type="button"
                        className="job-tool-btn"
                        title="Bold"
                        onClick={() => applyTextFormatting("jobDescription", "bold")}
                      >
                        <Bold size={13} />
                      </button>
                      <button
                        type="button"
                        className="job-tool-btn"
                        title="Italic"
                        onClick={() => applyTextFormatting("jobDescription", "italic")}
                      >
                        <Italic size={13} />
                      </button>
                      <button
                        type="button"
                        className="job-tool-btn"
                        title="Underline"
                        onClick={() => applyTextFormatting("jobDescription", "underline")}
                      >
                        <Underline size={13} />
                      </button>
                      <button
                        type="button"
                        className="job-tool-btn"
                        title="Bullet List"
                        onClick={() => applyTextFormatting("jobDescription", "bullet")}
                      >
                        <List size={14} />
                      </button>
                    </div>
                    <textarea
                      ref={descriptionRef}
                      id="admin-job-description"
                      placeholder="We are looking for a Senior Full Stack Developer to design, develop and maintain scalable web applications..."
                      value={form.jobDescription}
                      onChange={(e) => updateField("jobDescription", e.target.value)}
                      onBlur={() => handleFieldBlur("jobDescription")}
                    />
                  </div>
                  <div className="job-field-footer">
                    {getFieldError("jobDescription") ? (
                      <small className="admin-inline-error">{getFieldError("jobDescription")}</small>
                    ) : null}
                    <small
                      className={`job-word-count ${
                        getWordCount(form.jobDescription) > textFieldWordLimits.jobDescription
                          ? "over-limit"
                          : ""
                      }`}
                    >
                      {getWordCount(form.jobDescription)} / {textFieldWordLimits.jobDescription} words
                    </small>
                  </div>
                </div>

                <div className="job-field">
                  <label htmlFor="admin-job-responsibilities">
                    Key Responsibilities <span className="job-field-req">*</span>
                  </label>
                  <div
                    className={`job-rich-box ${
                      getFieldError("keyResponsibilities") ? "is-invalid" : ""
                    }`}
                  >
                    <div className="job-rich-toolbar">
                      <button
                        type="button"
                        className="job-tool-btn"
                        title="Bold"
                        onClick={() => applyTextFormatting("keyResponsibilities", "bold")}
                      >
                        <Bold size={13} />
                      </button>
                      <button
                        type="button"
                        className="job-tool-btn"
                        title="Italic"
                        onClick={() => applyTextFormatting("keyResponsibilities", "italic")}
                      >
                        <Italic size={13} />
                      </button>
                      <button
                        type="button"
                        className="job-tool-btn"
                        title="Bullet List"
                        onClick={() => applyTextFormatting("keyResponsibilities", "bullet")}
                      >
                        <List size={14} />
                      </button>
                      <button
                        type="button"
                        className="job-tool-btn"
                        title="Numbered List"
                        onClick={() => applyTextFormatting("keyResponsibilities", "number")}
                      >
                        <ListOrdered size={14} />
                      </button>
                    </div>
                    <textarea
                      ref={responsibilitiesRef}
                      id="admin-job-responsibilities"
                      placeholder={"• Design, develop and maintain web applications.\n• Build scalable and secure APIs and services."}
                      value={form.keyResponsibilities}
                      onChange={(e) => updateField("keyResponsibilities", e.target.value)}
                      onBlur={() => handleFieldBlur("keyResponsibilities")}
                    />
                  </div>
                  <div className="job-field-footer">
                    {getFieldError("keyResponsibilities") ? (
                      <small className="admin-inline-error">
                        {getFieldError("keyResponsibilities")}
                      </small>
                    ) : null}
                    <small
                      className={`job-word-count ${
                        getWordCount(form.keyResponsibilities) >
                        textFieldWordLimits.keyResponsibilities
                          ? "over-limit"
                          : ""
                      }`}
                    >
                      {getWordCount(form.keyResponsibilities)} /{" "}
                      {textFieldWordLimits.keyResponsibilities} words
                    </small>
                  </div>
                </div>
              </div>

              {/* Required Skills Chips + Application Deadline */}
              <div className="job-form-two-col">
                <div className="job-field">
                  <label htmlFor="admin-job-skill-input">
                    Required Skills <span className="job-field-req">*</span>
                  </label>
                  <div
                    className={`job-skills-box ${
                      getFieldError("mandatorySkills") ? "is-invalid" : ""
                    }`}
                  >
                    {skillChips.length > 0 ? (
                      <div className="job-skills-chips">
                        {skillChips.map((skill) => (
                          <span key={skill} className="job-skill-chip">
                            {skill}
                            <button
                              type="button"
                              aria-label={`Remove ${skill}`}
                              onClick={() => removeSkillChip(skill)}
                            >
                              <X size={12} />
                            </button>
                          </span>
                        ))}
                      </div>
                    ) : null}
                    <div className="job-skill-input-row">
                      <input
                        id="admin-job-skill-input"
                        type="text"
                        placeholder="Add a skill and press Enter"
                        value={skillInput}
                        onChange={(e) => setSkillInput(e.target.value)}
                        onKeyDown={handleSkillKeyDown}
                        onBlur={() => {
                          if (skillInput.trim()) addSkillChip();
                          else handleFieldBlur("mandatorySkills");
                        }}
                      />
                      {skillInput.trim() ? (
                        <button
                          type="button"
                          className="job-skill-add-btn"
                          onClick={() => addSkillChip()}
                        >
                          Add
                        </button>
                      ) : null}
                    </div>
                  </div>
                  {getFieldError("mandatorySkills") ? (
                    <small className="admin-inline-error">{getFieldError("mandatorySkills")}</small>
                  ) : null}
                </div>

                <div className="job-field">
                  <label htmlFor="admin-job-deadline">
                    Application Deadline <span className="job-field-req">*</span>
                  </label>
                  <div
                    className={`job-input-wrap ${
                      getFieldError("applicationDeadline")
                        ? "is-invalid"
                        : form.applicationDeadline
                        ? "is-valid"
                        : ""
                    }`}
                  >
                    <CalendarDays size={15} className="job-input-icon" aria-hidden="true" />
                    <input
                      id="admin-job-deadline"
                      type="date"
                      value={form.applicationDeadline}
                      onChange={(e) => updateField("applicationDeadline", e.target.value)}
                      onBlur={() => handleFieldBlur("applicationDeadline")}
                    />
                    {form.applicationDeadline && !getFieldError("applicationDeadline") ? (
                      <CheckCircle2 size={16} className="job-valid-check" aria-hidden="true" />
                    ) : null}
                  </div>
                  {getFieldError("applicationDeadline") ? (
                    <small className="admin-inline-error">
                      {getFieldError("applicationDeadline")}
                    </small>
                  ) : null}
                </div>
              </div>

              {/* Posting Status & Action Buttons */}
              <div className="job-workspace-actions">
                <div className="job-posting-status-group">
                  <span className="job-posting-status-label">Posting Status:</span>
                  <label className="job-radio-option">
                    <input
                      type="radio"
                      name="postingStatus"
                      checked={form.status === "draft"}
                      onChange={() => updateField("status", "draft")}
                    />
                    Draft <span className="job-radio-hint">(Save for later)</span>
                  </label>
                  <label className="job-radio-option">
                    <input
                      type="radio"
                      name="postingStatus"
                      checked={form.status === "open"}
                      onChange={() => updateField("status", "open")}
                    />
                    Publish <span className="job-radio-hint">(Visible on Careers page)</span>
                  </label>
                  {isEditing ? (
                    <label className="job-radio-option">
                      <input
                        type="radio"
                        name="postingStatus"
                        checked={form.status === "closed"}
                        onChange={() => updateField("status", "closed")}
                      />
                      Closed
                    </label>
                  ) : null}
                </div>

                <div className="job-submit-btns">
                  <button
                    type="button"
                    className="job-draft-btn"
                    disabled={saving}
                    onClick={() => handleSave("draft")}
                  >
                    <Save size={15} aria-hidden="true" />
                    {saving && form.status === "draft" ? "Saving..." : "Save as Draft"}
                  </button>
                  <button
                    type="button"
                    className="job-publish-btn"
                    disabled={saving}
                    onClick={() => handleSave(form.status === "closed" ? "closed" : "open")}
                  >
                    <Send size={15} aria-hidden="true" />
                    {saving
                      ? "Saving..."
                      : form.status === "closed"
                      ? "Save as Closed"
                      : isEditing
                      ? "Update & Publish"
                      : "Publish Job"}
                  </button>
                </div>
              </div>
            </section>

            {/* Right Column: Live Preview */}
            <JobLivePreviewPanel
              form={form}
              skillChips={skillChips}
              previewDevice={previewDevice}
              onDeviceChange={setPreviewDevice}
            />
          </div>
        )}

        {activeTab === "preview" && (
          <div className="job-publish-tab-wrap">
            <div className="job-readiness-bar">
              <div className="job-readiness-checks">
                {readinessChecks.map((check) => (
                  <span key={check.label} className={`job-check-badge ${check.ok ? "ok" : ""}`}>
                    <CheckCircle2 size={14} aria-hidden="true" />
                    {check.label}
                  </span>
                ))}
              </div>
              <div className="job-submit-btns">
                <button
                  type="button"
                  className="job-draft-btn"
                  disabled={saving}
                  onClick={() => handleSave("draft")}
                >
                  <Save size={15} aria-hidden="true" />
                  Save as Draft
                </button>
                <button
                  type="button"
                  className="job-publish-btn"
                  disabled={saving}
                  onClick={() => handleSave("open")}
                >
                  <Send size={15} aria-hidden="true" />
                  {saving ? "Publishing..." : isEditing ? "Update & Publish" : "Publish Job"}
                </button>
              </div>
            </div>

            <JobLivePreviewPanel
              form={form}
              skillChips={skillChips}
              previewDevice={previewDevice}
              onDeviceChange={setPreviewDevice}
              expanded
            />
          </div>
        )}

        {activeTab === "guidelines" && (
          <div className="job-guidelines-card">
            <div className="job-section-title">
              <span className="job-section-bar" aria-hidden="true" />
              <span>PIRNAV Job Posting Guidelines</span>
            </div>
            <div className="job-guidelines-grid">
              {guidelinesList.map((item) => (
                <div key={item.title} className="job-guideline-item">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="jobs-wrapper admin-jobs-page">
      {/* Breadcrumb */}
      <div className="admin-jobs-breadcrumb">
        <button
          type="button"
          className="job-breadcrumb-link"
          onClick={() => navigate("/admin")}
        >
          <Home size={14} aria-hidden="true" />
          <span>Admin</span>
        </button>
        <ChevronRight size={14} aria-hidden="true" />
        <span className="job-breadcrumb-current">Jobs</span>
      </div>

      {/* Header Row */}
      <div className="admin-jobs-title-bar">
        <div className="admin-jobs-heading-group">
          <span className="admin-jobs-title-icon" aria-hidden="true">
            <Briefcase size={24} />
          </span>
          <div>
            <h1>Jobs</h1>
            <p>Manage job postings, view details and track their status.</p>
          </div>
        </div>

        <button type="button" className="admin-post-job-cta" onClick={openCreate}>
          <Plus size={17} aria-hidden="true" />
          <span>Post New Job</span>
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="admin-jobs-toolbar">
        <div className="admin-jobs-search-box">
          <Search size={16} className="admin-jobs-search-icon" aria-hidden="true" />
          <input
            type="search"
            placeholder="Search jobs by title, department, or skill..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search jobs by title, department, or skill"
          />
          {search ? (
            <button
              type="button"
              className="admin-jobs-clear-btn"
              onClick={() => setSearch("")}
              aria-label="Clear job search"
            >
              <X size={14} aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <label className="admin-jobs-dept-select">
          <Layers size={15} className="admin-jobs-dept-icon" aria-hidden="true" />
          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            aria-label="Filter jobs by department"
          >
            <option value="all">All Departments</option>
            {availableDepartments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </label>

        <div className="admin-jobs-status-group" role="tablist" aria-label="Filter by job status">
          {[
            { id: "all", label: `All (${statusCounts.all})`, dot: false },
            { id: "open", label: `Published (${statusCounts.open})`, dot: true },
            { id: "draft", label: `Drafts (${statusCounts.draft})`, dot: true },
            { id: "closed", label: `Closed (${statusCounts.closed})`, dot: true },
          ].map((pill) => {
            const isActive = statusFilter === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`admin-jobs-status-pill ${isActive ? "is-active" : ""}`}
                onClick={() => setStatusFilter(pill.id)}
              >
                {pill.dot && (
                  <span className={`admin-jobs-dot is-${pill.id}`} aria-hidden="true" />
                )}
                <span>{pill.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="admin-jobs-loading-card" aria-busy="true">
          <div className="admin-jobs-skel-row" />
          <div className="admin-jobs-skel-row short" />
        </div>
      )}

      {/* Error State */}
      {!loading && listError && (
        <div className="admin-jobs-empty-card admin-jobs-error-card" role="alert">
          <span className="admin-jobs-empty-icon is-error" aria-hidden="true">
            <AlertCircle size={26} />
          </span>
          <h3>Unable to load job openings</h3>
          <p>{listError}</p>
          <button type="button" className="admin-jobs-reset-btn" onClick={fetchJobs}>
            <RefreshCw size={15} aria-hidden="true" />
            <span>Try Again</span>
          </button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !listError && filteredJobs.length === 0 && (
        <div className="admin-jobs-empty-card">
          <span className="admin-jobs-empty-icon" aria-hidden="true">
            <Briefcase size={26} />
          </span>
          <h3>No matching job openings</h3>
          <p>
            {jobs.length === 0
              ? "Get started by creating your first PIRNAV career opening."
              : "Try clearing your search, department, or status filters."}
          </p>
          {jobs.length > 0 ? (
            <button
              type="button"
              className="admin-jobs-reset-btn"
              onClick={() => {
                setSearch("");
                setDepartmentFilter("all");
                setStatusFilter("all");
              }}
            >
              <RotateCcw size={15} aria-hidden="true" />
              <span>Reset Filters</span>
            </button>
          ) : (
            <button type="button" className="admin-post-job-cta" onClick={openCreate}>
              <Plus size={16} aria-hidden="true" />
              <span>Post New Job</span>
            </button>
          )}
        </div>
      )}

      {/* Interactive Jobs Cards */}
      {!loading && filteredJobs.length > 0 && (
        <div className="admin-jobs-list">
          {filteredJobs.map((job) => {
            const statusKey = String(job.status || "open").toLowerCase();
            const statusText =
              statusKey === "open"
                ? "Published"
                : statusKey.charAt(0).toUpperCase() + statusKey.slice(1);
            const isExpanded = effectiveOpenId === job.id;
            const responsibilitiesList = splitJobResponsibilities(
              job.keyResponsibilities || job.responsibilities
            );
            const jobSkills = splitJobSkills(job.mandatorySkills);

            return (
              <article
                key={job.id}
                className={`admin-job-card ${isExpanded ? "is-expanded" : ""}`}
              >
                <div className="admin-job-card-header">
                  <div className="admin-job-card-left">
                    <span className="admin-job-card-icon" aria-hidden="true">
                      <Briefcase size={22} />
                    </span>

                    <div className="admin-job-card-main">
                      <div className="job-admin-title-row">
                        <h3>{job.jobTitle}</h3>
                        <span className={`job-status-pill is-${statusKey}`}>
                          <span className={`admin-jobs-dot is-${statusKey}`} aria-hidden="true" />
                          {statusText}
                        </span>
                        {job.department ? (
                          <span className="job-dept-chip">
                            <Layers size={12} aria-hidden="true" />
                            {job.department}
                          </span>
                        ) : null}
                      </div>

                      <div className="admin-job-meta-row">
                        <span>
                          <MapPin size={14} aria-hidden="true" />
                          {job.workLocation || "Hyderabad"}
                        </span>
                        <span className="admin-job-meta-sep" aria-hidden="true" />
                        <span>
                          <Briefcase size={14} aria-hidden="true" />
                          {formatJobTypeLabel(job.jobType)}
                        </span>
                        <span className="admin-job-meta-sep" aria-hidden="true" />
                        <span>
                          <Clock size={14} aria-hidden="true" />
                          Experience: {job.experience || "Not specified"}
                        </span>
                        {job.applicationDeadline ? (
                          <>
                            <span className="admin-job-meta-sep" aria-hidden="true" />
                            <span>
                              <CalendarDays size={14} aria-hidden="true" />
                              Deadline: {formatDeadlineDate(job.applicationDeadline)}
                            </span>
                          </>
                        ) : null}
                      </div>
                    </div>
                  </div>

                  <div className="admin-job-card-actions">
                    <button
                      type="button"
                      className="admin-job-expand-btn"
                      onClick={() => setOpenId(isExpanded ? null : job.id)}
                      aria-expanded={isExpanded}
                      aria-label={isExpanded ? "Collapse job details" : "Expand job details"}
                      title={isExpanded ? "Collapse details" : "View details"}
                    >
                      {isExpanded ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                    </button>

                    <button
                      type="button"
                      className="admin-job-edit-btn"
                      onClick={() => openEdit(job)}
                    >
                      <Pencil size={14} aria-hidden="true" />
                      <span>Edit</span>
                    </button>

                    <button
                      type="button"
                      className="admin-job-delete-btn"
                      onClick={() => {
                        setEditingJob(job);
                        setDeleteModal(true);
                      }}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="admin-job-card-details">
                    {/* Left Column: 3 Highlight Summary Tiles */}
                    <div className="admin-job-summary-col">
                      <div className="admin-job-info-tile">
                        <span className="admin-job-tile-icon" aria-hidden="true">
                          <Wallet size={18} />
                        </span>
                        <div>
                          <small>Salary Range</small>
                          <strong className="is-salary">
                            {job.ctc?.trim() || "Negotiable"}
                          </strong>
                        </div>
                      </div>

                      <div className="admin-job-info-tile">
                        <span className="admin-job-tile-icon" aria-hidden="true">
                          <BarChart3 size={18} />
                        </span>
                        <div>
                          <small>Status</small>
                          <span className={`job-status-pill is-${statusKey} is-inline-tile`}>
                            {statusText}
                          </span>
                        </div>
                      </div>

                      <div className="admin-job-info-tile">
                        <span className="admin-job-tile-icon" aria-hidden="true">
                          <CalendarDays size={18} />
                        </span>
                        <div>
                          <small>Application Deadline</small>
                          <strong>
                            {job.applicationDeadline
                              ? formatDeadlineDate(job.applicationDeadline)
                              : "Open until filled"}
                          </strong>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Description, Responsibilities & Skills */}
                    <div className="admin-job-detail-col">
                      <div className="admin-job-detail-block">
                        <h4>
                          <FileText size={16} aria-hidden="true" />
                          <span>Job Description</span>
                        </h4>
                        <p>{renderSafeFormattedText(job.jobDescription)}</p>
                      </div>

                      <div className="admin-job-detail-block">
                        <h4>
                          <List size={16} aria-hidden="true" />
                          <span>Key Responsibilities</span>
                        </h4>
                        {responsibilitiesList.length > 0 ? (
                          <ul className="admin-job-resp-list">
                            {responsibilitiesList.map((resp, idx) => (
                              <li key={`${job.id}-resp-${idx}`}>
                                {renderSafeFormattedText(resp)}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="admin-job-muted">No responsibilities listed.</p>
                        )}
                      </div>

                      <div className="admin-job-detail-block">
                        <h4>
                          <Code2 size={16} aria-hidden="true" />
                          <span>Required Skills</span>
                        </h4>
                        {jobSkills.length > 0 ? (
                          <div className="admin-job-skills-row">
                            {jobSkills.map((skill) => (
                              <span key={skill} className="admin-job-skill-chip">
                                {skill}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <p className="admin-job-muted">Not specified</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {deleteModal && (
        <div className="modal-overlay" onClick={() => !deleting && setDeleteModal(false)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-jobs-delete-title"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="admin-jobs-delete-title">Delete Job</h3>
            <p>
              Are you sure you want to delete{" "}
              <strong>{editingJob?.jobTitle || "this job"}</strong>?
            </p>
            <div className="modal-actions">
              <button
                ref={deleteCancelRef}
                type="button"
                className="job-modal-cancel-btn"
                onClick={() => setDeleteModal(false)}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="delete-btn job-modal-action-btn"
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminJobs;
