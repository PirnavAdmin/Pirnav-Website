import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  Building2,
  CalendarClock,
  CheckCircle2,
  Clock3,
  Download,
  ExternalLink,
  Filter,
  Mail,
  MonitorPlay,
  MoreHorizontal,
  Package,
  Phone,
  PhoneCall,
  Plus,
  RefreshCw,
  Search,
  Send,
  Tag,
  UserCheck,
  X,
} from "lucide-react";
import "./Admin.css";
import "./DemoLeads.css";
import { buildApiUrl } from "../../config/api";
import { PIRNAV_PRODUCTS } from "../Common/pirnavProducts.js";
import { useModalFocus } from "../../hooks/useModalFocus";

const DEMO_API = buildApiUrl("Demo");
const ADMINS_API = buildApiUrl("Admin/admins");

const STATUS_OPTIONS = [
  "New",
  "Contacted",
  "Demo Scheduled",
  "Demo Completed",
  "Qualified",
  "Converted",
  "Lost",
];

const getStatusSlug = (status = "") =>
  String(status || "New")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");

const getInitials = (name = "") => {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "DL";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatDateTime = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const toDateInput = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().split("T")[0];
};

const initialAddForm = {
  productId: PIRNAV_PRODUCTS[0]?.id || "curecode",
  name: "",
  email: "",
  phone: "",
  company: "",
  preferredDemoDate: "",
  message: "",
};

const DemoLeads = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const filterPopoverRef = useRef(null);

  const [leads, setLeads] = useState([]);
  const [summary, setSummary] = useState({
    total: 0,
    newRequests: 0,
    contacted: 0,
    demoScheduled: 0,
    demosCompleted: 0,
    qualified: 0,
    converted: 0,
    lost: 0,
  });
  const [admins, setAdmins] = useState([]);

  const [search, setSearch] = useState("");
  const [productFilter, setProductFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [assignedFilter, setAssignedFilter] = useState("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);

  const [loading, setLoading] = useState(false);
  const [activeLeadId, setActiveLeadId] = useState(null);
  const [selectedLead, setSelectedLead] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [actionBusy, setActionBusy] = useState(false);
  const [notice, setNotice] = useState(null);

  const [filterOpen, setFilterOpen] = useState(false);
  const [openRowMenuId, setOpenRowMenuId] = useState(null);
  const [detailMenuOpen, setDetailMenuOpen] = useState(false);
  const [modalMode, setModalMode] = useState(null); // "status" | "assign" | "add" | "full" | "bulk-status" | "bulk-assign"
  const [addForm, setAddForm] = useState(initialAddForm);
  const [selectedIds, setSelectedIds] = useState([]);
  const [bulkStatusForm, setBulkStatusForm] = useState({
    status: "Contacted",
    followUpDate: "",
    notes: "",
  });
  const [bulkAssignForm, setBulkAssignForm] = useState({
    assignedToUserId: "",
    notes: "",
  });
  const dlModalRef = useRef(null);
  const selectAllRef = useRef(null);

  useModalFocus({
    isOpen: Boolean(modalMode),
    onClose: () => {
      if (!actionBusy) setModalMode(null);
    },
    modalRef: dlModalRef,
    disableEscape: Boolean(actionBusy),
  });

  const [statusForm, setStatusForm] = useState({
    status: "New",
    followUpDate: "",
    notes: "",
  });
  const [assignForm, setAssignForm] = useState({
    assignedToUserId: "",
    notes: "",
  });
  const [activityNote, setActivityNote] = useState("");
  const [activityFollowUp, setActivityFollowUp] = useState("");

  useEffect(() => {
    if (!modalMode && !openRowMenuId && !detailMenuOpen && !filterOpen) return undefined;
    const handleEscape = (e) => {
      if (e.key !== "Escape") return;
      if (modalMode && !actionBusy) {
        setModalMode(null);
      } else {
        setOpenRowMenuId(null);
        setDetailMenuOpen(false);
        setFilterOpen(false);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [modalMode, actionBusy, openRowMenuId, detailMenuOpen, filterOpen]);

  const getHeaders = useCallback(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      navigate("/admin-login");
      return null;
    }
    return {
      "Content-Type": "application/json",
      "ngrok-skip-browser-warning": "true",
      Authorization: `Bearer ${token}`,
    };
  }, [navigate]);

  const fetchAdmins = useCallback(async () => {
    const headers = getHeaders();
    if (!headers) return;
    try {
      const res = await fetch(ADMINS_API, { headers });
      if (!res.ok) return;
      const data = await res.json();
      setAdmins(Array.isArray(data) ? data : data?.data || []);
    } catch {
      // Non-fatal
    }
  }, [getHeaders]);

  const openLeadDetail = useCallback(
    async (id) => {
      if (!id) return;
      const headers = getHeaders();
      if (!headers) return;

      try {
        setDetailLoading(true);
        setActiveLeadId(id);
        const res = await fetch(`${DEMO_API}/${id}`, { headers });
        if (res.status === 401) {
          navigate("/admin-login");
          return;
        }
        if (!res.ok) throw new Error("Demo lead not found.");

        const detail = await res.json();
        setSelectedLead(detail);
        setStatusForm({
          status: detail.status || "New",
          followUpDate: toDateInput(detail.followUpDate),
          notes: "",
        });
        setAssignForm({
          assignedToUserId: detail.assignedToUserId ? String(detail.assignedToUserId) : "",
          notes: "",
        });
        setActivityNote("");
        setActivityFollowUp(toDateInput(detail.followUpDate));
      } catch (err) {
        setNotice({ type: "error", text: err.message || "Failed to load lead details." });
      } finally {
        setDetailLoading(false);
      }
    },
    [getHeaders, navigate]
  );

  const fetchLeads = useCallback(async () => {
    const headers = getHeaders();
    if (!headers) return;

    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: String(page),
        pageSize: "10",
      });
      if (productFilter !== "all") params.set("productId", productFilter);
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (assignedFilter !== "all") params.set("assignedToUserId", assignedFilter);
      if (fromDate) params.set("fromDate", fromDate);
      if (toDate) params.set("toDate", toDate);
      if (search.trim()) params.set("search", search.trim());

      const res = await fetch(`${DEMO_API}?${params.toString()}`, { headers });
      if (res.status === 401) {
        navigate("/admin-login");
        return;
      }
      if (!res.ok) throw new Error("Unable to load demo leads.");

      const data = await res.json();
      const items = Array.isArray(data?.items) ? data.items : [];
      setLeads(items);
      if (data?.summary) setSummary(data.summary);
      setTotalPages(data?.totalPages || 1);
      setTotalRecords(data?.totalRecords ?? items.length);

      if (items.length > 0) {
        const keepCurrent = items.find((i) => i.id === activeLeadId);
        const target = keepCurrent || items[0];
        if (!selectedLead || selectedLead.id !== target.id) {
          openLeadDetail(target.id);
        }
      } else {
        setSelectedLead(null);
        setActiveLeadId(null);
      }
    } catch (err) {
      setNotice({ type: "error", text: err.message || "Failed to load demo leads." });
    } finally {
      setLoading(false);
    }
  }, [
    activeLeadId,
    assignedFilter,
    fromDate,
    getHeaders,
    navigate,
    openLeadDetail,
    page,
    productFilter,
    search,
    selectedLead,
    statusFilter,
    toDate,
  ]);

  useEffect(() => {
    fetchAdmins();
  }, [fetchAdmins]);

  useEffect(() => {
    fetchLeads();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, productFilter, statusFilter, assignedFilter, fromDate, toDate, search]);

  useEffect(() => {
    const deepLinkId = searchParams.get("id");
    if (deepLinkId) {
      openLeadDetail(Number(deepLinkId));
      setSearchParams({}, { replace: true });
    }
  }, [openLeadDetail, searchParams, setSearchParams]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (filterPopoverRef.current && !filterPopoverRef.current.contains(e.target)) {
        setFilterOpen(false);
      }
      if (!e.target.closest?.(".admin-dl-row-menu-wrap")) {
        setOpenRowMenuId(null);
        setDetailMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    if (!notice) return undefined;
    const t = setTimeout(() => setNotice(null), 4500);
    return () => clearTimeout(t);
  }, [notice]);

  const handleStatusSave = async (event) => {
    event.preventDefault();
    if (!selectedLead) return;
    const headers = getHeaders();
    if (!headers) return;

    try {
      setActionBusy(true);
      const res = await fetch(`${DEMO_API}/${selectedLead.id}/status`, {
        method: "PUT",
        headers,
        body: JSON.stringify({
          status: statusForm.status,
          followUpDate: statusForm.followUpDate || null,
          notes: statusForm.notes.trim() || null,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Unable to update status.");

      setNotice({ type: "success", text: `Lead status updated to ${statusForm.status}.` });
      setModalMode(null);
      await Promise.all([openLeadDetail(selectedLead.id), fetchLeads()]);
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    } finally {
      setActionBusy(false);
    }
  };

  const handleAssignSave = async (event) => {
    event.preventDefault();
    if (!selectedLead) return;
    const headers = getHeaders();
    if (!headers) return;

    try {
      setActionBusy(true);
      const res = await fetch(`${DEMO_API}/${selectedLead.id}/assign`, {
        method: "PUT",
        headers,
        body: JSON.stringify({
          assignedToUserId: assignForm.assignedToUserId ? Number(assignForm.assignedToUserId) : null,
          notes: assignForm.notes.trim() || null,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Unable to assign owner.");

      setNotice({ type: "success", text: data?.message || "Assignment updated." });
      setModalMode(null);
      await Promise.all([openLeadDetail(selectedLead.id), fetchLeads()]);
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    } finally {
      setActionBusy(false);
    }
  };

  const handleAddNote = async (event) => {
    event.preventDefault();
    if (!selectedLead || !activityNote.trim()) return;
    const headers = getHeaders();
    if (!headers) return;

    try {
      setActionBusy(true);
      const res = await fetch(`${DEMO_API}/${selectedLead.id}/activities`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          notes: activityNote.trim(),
          followUpDate: activityFollowUp || null,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Unable to save note.");

      setNotice({ type: "success", text: "Follow-up activity recorded." });
      setActivityNote("");
      await Promise.all([openLeadDetail(selectedLead.id), fetchLeads()]);
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    } finally {
      setActionBusy(false);
    }
  };

  const handleRetryEmails = async (leadId = selectedLead?.id) => {
    if (!leadId) return;
    const headers = getHeaders();
    if (!headers) return;

    try {
      setActionBusy(true);
      const res = await fetch(`${DEMO_API}/${leadId}/retry-emails`, {
        method: "POST",
        headers,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Unable to queue retry.");

      setNotice({ type: "success", text: data?.message || "Emails queued for retry." });
      if (selectedLead?.id === leadId) await openLeadDetail(leadId);
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    } finally {
      setActionBusy(false);
    }
  };

  const handleCreateLead = async (event) => {
    event.preventDefault();
    if (!addForm.name.trim() || !addForm.email.trim() || !addForm.phone.trim()) {
      setNotice({ type: "error", text: "Customer name, email, and phone are required." });
      return;
    }

    try {
      setActionBusy(true);
      const res = await fetch(DEMO_API, {
        method: "POST",
        headers: { "Content-Type": "application/json", "ngrok-skip-browser-warning": "true" },
        body: JSON.stringify({
          productId: addForm.productId,
          name: addForm.name.trim(),
          email: addForm.email.trim(),
          phone: addForm.phone.trim(),
          company: addForm.company.trim() || "Direct Inquiry",
          preferredDemoDate: addForm.preferredDemoDate || null,
          message: addForm.message.trim() || "Demo requested via Admin portal.",
          consentAccepted: true,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Unable to add demo lead.");

      setNotice({ type: "success", text: `Demo lead ${data?.referenceNumber || ""} created.` });
      setModalMode(null);
      setAddForm(initialAddForm);
      setPage(1);
      await fetchLeads();
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    } finally {
      setActionBusy(false);
    }
  };

  const clearFilters = () => {
    setSearch("");
    setProductFilter("all");
    setStatusFilter("all");
    setAssignedFilter("all");
    setFromDate("");
    setToDate("");
    setPage(1);
    setSelectedIds([]);
    setFilterOpen(false);
  };

  const visibleSelectedIds = useMemo(() => {
    if (selectedIds.length === 0 || leads.length === 0) return [];
    const currentPageIds = new Set(leads.map((l) => l.id));
    return selectedIds.filter((id) => currentPageIds.has(id));
  }, [leads, selectedIds]);

  const allCurrentPageSelected =
    leads.length > 0 && visibleSelectedIds.length === leads.length;
  const someCurrentPageSelected =
    visibleSelectedIds.length > 0 && visibleSelectedIds.length < leads.length;

  useEffect(() => {
    if (selectAllRef.current) {
      selectAllRef.current.indeterminate = someCurrentPageSelected;
    }
  }, [someCurrentPageSelected]);

  const toggleLeadSelection = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAllCurrentPage = () => {
    if (allCurrentPageSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(leads.map((l) => l.id));
    }
  };

  const clearSelection = () => setSelectedIds([]);

  const handleBulkStatusSave = async (event) => {
    event.preventDefault();
    if (visibleSelectedIds.length === 0 || actionBusy) return;
    const headers = getHeaders();
    if (!headers) return;

    try {
      setActionBusy(true);
      const res = await fetch(`${DEMO_API}/bulk-status`, {
        method: "PUT",
        headers,
        body: JSON.stringify({
          ids: visibleSelectedIds,
          status: bulkStatusForm.status,
          followUpDate: bulkStatusForm.followUpDate || null,
          notes: bulkStatusForm.notes.trim() || null,
        }),
      });
      if (res.status === 401) {
        navigate("/admin-login");
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Unable to update selected leads.");

      setNotice({
        type: "success",
        text: data?.message || `Updated status for ${visibleSelectedIds.length} lead(s).`,
      });
      setModalMode(null);
      setSelectedIds([]);
      setBulkStatusForm({ status: "Contacted", followUpDate: "", notes: "" });
      await fetchLeads();
      if (selectedLead?.id && visibleSelectedIds.includes(selectedLead.id)) {
        await openLeadDetail(selectedLead.id);
      }
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    } finally {
      setActionBusy(false);
    }
  };

  const handleBulkAssignSave = async (event) => {
    event.preventDefault();
    if (visibleSelectedIds.length === 0 || actionBusy) return;
    const headers = getHeaders();
    if (!headers) return;

    try {
      setActionBusy(true);
      const res = await fetch(`${DEMO_API}/bulk-assign`, {
        method: "PUT",
        headers,
        body: JSON.stringify({
          ids: visibleSelectedIds,
          assignedToUserId: bulkAssignForm.assignedToUserId
            ? Number(bulkAssignForm.assignedToUserId)
            : null,
          notes: bulkAssignForm.notes.trim() || null,
        }),
      });
      if (res.status === 401) {
        navigate("/admin-login");
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Unable to assign selected leads.");

      setNotice({
        type: "success",
        text: data?.message || `Updated owner for ${visibleSelectedIds.length} lead(s).`,
      });
      setModalMode(null);
      setSelectedIds([]);
      setBulkAssignForm({ assignedToUserId: "", notes: "" });
      await fetchLeads();
      if (selectedLead?.id && visibleSelectedIds.includes(selectedLead.id)) {
        await openLeadDetail(selectedLead.id);
      }
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    } finally {
      setActionBusy(false);
    }
  };

  const handleExportSelected = () => {
    const selectedRows = leads.filter((l) => visibleSelectedIds.includes(l.id));
    if (selectedRows.length === 0) {
      setNotice({ type: "error", text: "Select at least one lead to export." });
      return;
    }

    const escapeCsvCell = (value) => {
      const raw = value === null || value === undefined ? "" : String(value);
      const safe = /^[=+\-@\t\r]/.test(raw.trimStart()) ? `'${raw}` : raw;
      return `"${safe.replace(/"/g, '""')}"`;
    };

    const headers = [
      "Reference",
      "Product",
      "Customer Name",
      "Email",
      "Phone",
      "Company",
      "Preferred Demo Date",
      "Status",
      "Assigned To",
      "Follow-Up Date",
      "Submitted At",
    ];
    const csvLines = [
      headers.map(escapeCsvCell).join(","),
      ...selectedRows.map((lead) =>
        [
          lead.referenceNumber,
          lead.productName,
          lead.name,
          lead.email,
          lead.phone,
          lead.company,
          lead.preferredDemoDate || "",
          lead.status,
          lead.assignedToUsername || "Unassigned",
          lead.followUpDate || "",
          lead.createdAt || "",
        ]
          .map(escapeCsvCell)
          .join(",")
      ),
    ];

    const blob = new Blob([`\uFEFF${csvLines.join("\r\n")}`], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `pirnav-demo-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setNotice({
      type: "success",
      text: `Exported ${selectedRows.length} selected demo lead(s) to CSV.`,
    });
  };

  const kpiCards = [
    { key: "New", label: "New Requests", value: summary.newRequests, icon: Send, tone: "new" },
    { key: "Contacted", label: "Contacted", value: summary.contacted, icon: PhoneCall, tone: "contacted" },
    { key: "Demo Completed", label: "Demos Completed", value: summary.demosCompleted, icon: MonitorPlay, tone: "demo" },
    { key: "Converted", label: "Converted", value: summary.converted, icon: CheckCircle2, tone: "converted" },
  ];

  const tabOptions = [
    { key: "all", label: `All Leads (${summary.total})` },
    { key: "New", label: `New (${summary.newRequests})` },
    { key: "Contacted", label: `Contacted (${summary.contacted})` },
    { key: "Demo Completed", label: `Demo Done (${summary.demosCompleted})` },
    { key: "Converted", label: `Converted (${summary.converted})` },
  ];

  const hasExtraFilters = productFilter !== "all" || assignedFilter !== "all" || fromDate || toDate;

  const activeSummaryRow = useMemo(
    () => leads.find((l) => l.id === activeLeadId) || selectedLead,
    [leads, activeLeadId, selectedLead]
  );

  return (
    <div className="admin-dl-page">
      {/* Header Row + 4 Pastel KPI Cards */}
      <header className="admin-dl-header">
        <div className="admin-dl-title-block">
          <span className="admin-dl-title-icon" aria-hidden="true">
            <MonitorPlay size={22} />
          </span>
          <div>
            <h1>Demo Leads</h1>
            <p>Manage product demo requests, track progress, and convert to opportunities.</p>
          </div>
        </div>

        <div className="admin-dl-kpi-row">
          {kpiCards.map((kpi) => {
            const Icon = kpi.icon;
            const isActive = statusFilter === kpi.key;
            return (
              <button
                key={kpi.key}
                type="button"
                className={`admin-dl-kpi-card is-${kpi.tone} ${isActive ? "is-active" : ""}`}
                onClick={() => {
                  setStatusFilter((prev) => (prev === kpi.key ? "all" : kpi.key));
                  setPage(1);
                }}
              >
                <span className="admin-dl-kpi-icon" aria-hidden="true">
                  <Icon size={18} />
                </span>
                <span className="admin-dl-kpi-copy">
                  <strong>{kpi.value}</strong>
                  <span>{kpi.label}</span>
                </span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Filter Tabs + Search + Filter Popover + Add Demo Lead CTA */}
      <div className="admin-dl-toolbar">
        <div className="admin-dl-tabs" role="tablist" aria-label="Filter demo leads by status">
          {tabOptions.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={statusFilter === tab.key}
              className={`admin-dl-tab ${statusFilter === tab.key ? "is-active" : ""}`}
              onClick={() => {
                setStatusFilter(tab.key);
                setPage(1);
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="admin-dl-toolbar-right">
          <div className="admin-dl-search">
            <Search size={15} aria-hidden="true" />
            <input
              type="search"
              placeholder="Search by customer, company or email..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              aria-label="Search demo leads"
            />
          </div>

          <div className="admin-dl-filter-wrap" ref={filterPopoverRef}>
            <button
              type="button"
              className={`admin-dl-filter-btn ${filterOpen || hasExtraFilters ? "is-active" : ""}`}
              onClick={() => setFilterOpen((p) => !p)}
              title="More filters"
              aria-label="Toggle filters"
            >
              <Filter size={15} />
            </button>

            {filterOpen ? (
              <div className="admin-dl-filter-popover">
                <label>
                  <span>Product</span>
                  <select
                    value={productFilter}
                    onChange={(e) => {
                      setProductFilter(e.target.value);
                      setPage(1);
                    }}
                  >
                    <option value="all">All Products</option>
                    {PIRNAV_PRODUCTS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  <span>Assigned To</span>
                  <select
                    value={assignedFilter}
                    onChange={(e) => {
                      setAssignedFilter(e.target.value);
                      setPage(1);
                    }}
                  >
                    <option value="all">All Owners</option>
                    {admins.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.username}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  <span>From Date</span>
                  <input
                    type="date"
                    value={fromDate}
                    onChange={(e) => {
                      setFromDate(e.target.value);
                      setPage(1);
                    }}
                  />
                </label>

                <label>
                  <span>To Date</span>
                  <input
                    type="date"
                    value={toDate}
                    min={fromDate || undefined}
                    onChange={(e) => {
                      setToDate(e.target.value);
                      setPage(1);
                    }}
                  />
                </label>

                <div className="admin-dl-filter-pop-actions">
                  <button type="button" className="admin-dl-btn-outline" onClick={clearFilters}>
                    Reset
                  </button>
                  <button
                    type="button"
                    className="admin-dl-btn-primary"
                    onClick={() => setFilterOpen(false)}
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          <button
            type="button"
            className="admin-dl-cta-btn"
            onClick={() => {
              setAddForm(initialAddForm);
              setModalMode("add");
            }}
          >
            <Plus size={15} aria-hidden="true" />
            <span>Add Demo Lead</span>
          </button>
        </div>
      </div>

      {notice ? (
        <div role="status" aria-live="polite" className={`admin-dl-toast is-${notice.type}`}>
          <span>{notice.text}</span>
          <button type="button" onClick={() => setNotice(null)} aria-label="Dismiss notification">
            <X size={14} />
          </button>
        </div>
      ) : null}

      {visibleSelectedIds.length > 0 ? (
        <div className="admin-dl-bulk-bar" role="region" aria-label="Bulk actions for selected leads">
          <span className="admin-dl-bulk-count">
            <strong>{visibleSelectedIds.length}</strong> lead{visibleSelectedIds.length === 1 ? "" : "s"} selected on this page
          </span>
          <div className="admin-dl-bulk-actions">
            <button
              type="button"
              className="admin-dl-btn-outline"
              disabled={actionBusy}
              onClick={() => setModalMode("bulk-status")}
            >
              <Tag size={14} aria-hidden="true" />
              <span>Update Status</span>
            </button>
            <button
              type="button"
              className="admin-dl-btn-outline"
              disabled={actionBusy}
              onClick={() => setModalMode("bulk-assign")}
            >
              <UserCheck size={14} aria-hidden="true" />
              <span>Assign Leads</span>
            </button>
            <button
              type="button"
              className="admin-dl-btn-outline"
              disabled={actionBusy}
              onClick={handleExportSelected}
            >
              <Download size={14} aria-hidden="true" />
              <span>Export Selected</span>
            </button>
            <button
              type="button"
              className="admin-dl-bulk-clear"
              disabled={actionBusy}
              onClick={clearSelection}
            >
              Clear
            </button>
          </div>
        </div>
      ) : null}

      {/* Split Workspace: Table + Sticky Lead Details */}
      <div className="admin-dl-workspace">
        <div className="admin-dl-table-card">
          {loading ? (
            <div className="admin-dl-empty">Loading demo leads...</div>
          ) : leads.length === 0 ? (
            <div className="admin-dl-empty">
              <MonitorPlay size={28} aria-hidden="true" />
              <strong>No demo leads found</strong>
              <span>Try clearing your search or status filter.</span>
            </div>
          ) : (
            <div className="admin-dl-table-scroll">
              <table className="admin-dl-table">
                <thead>
                  <tr>
                    <th className="admin-dl-col-check">
                      <input
                        ref={selectAllRef}
                        type="checkbox"
                        className="admin-dl-checkbox"
                        checked={allCurrentPageSelected}
                        onChange={toggleSelectAllCurrentPage}
                        aria-label="Select all demo leads on current page"
                      />
                    </th>
                    <th>Reference</th>
                    <th>Customer</th>
                    <th>Product</th>
                    <th>Assigned To</th>
                    <th>Status</th>
                    <th>Submitted</th>
                    <th style={{ width: 48 }} />
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => {
                    const isSelected = lead.id === activeLeadId;
                    const isChecked = visibleSelectedIds.includes(lead.id);
                    return (
                      <tr
                        key={lead.id}
                        className={`${isSelected ? "is-selected" : ""}${isChecked ? " is-bulk-selected" : ""}`.trim()}
                        tabIndex={0}
                        onClick={() => openLeadDetail(lead.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            openLeadDetail(lead.id);
                          }
                        }}
                      >
                        <td
                          className="admin-dl-col-check"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <input
                            type="checkbox"
                            className="admin-dl-checkbox"
                            checked={isChecked}
                            onChange={() => toggleLeadSelection(lead.id)}
                            onClick={(e) => e.stopPropagation()}
                            onKeyDown={(e) => e.stopPropagation()}
                            aria-label={`Select lead ${lead.referenceNumber}`}
                          />
                        </td>
                        <td>
                          <span className="admin-dl-ref">{lead.referenceNumber}</span>
                        </td>
                        <td>
                          <div className="admin-dl-cust-cell">
                            <span className="admin-dl-mini-avatar">{getInitials(lead.name)}</span>
                            <div className="admin-dl-cust-copy">
                              <strong>{lead.name}</strong>
                              <small>{lead.email}</small>
                            </div>
                          </div>
                        </td>
                        <td>{lead.productName}</td>
                        <td>{lead.assignedToUsername || "Unassigned"}</td>
                        <td>
                          <span className={`admin-dl-status-pill is-${getStatusSlug(lead.status)}`}>
                            {lead.status}
                          </span>
                        </td>
                        <td>{formatDate(lead.createdAt)}</td>
                        <td onClick={(e) => e.stopPropagation()}>
                          <div className="admin-dl-row-menu-wrap">
                            <button
                              type="button"
                              className="admin-dl-icon-btn"
                              onClick={() =>
                                setOpenRowMenuId((prev) => (prev === lead.id ? null : lead.id))
                              }
                              aria-label={`Actions for ${lead.name}`}
                            >
                              <MoreHorizontal size={15} />
                            </button>
                            {openRowMenuId === lead.id ? (
                              <div className="admin-dl-dropdown-menu">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenRowMenuId(null);
                                    openLeadDetail(lead.id);
                                  }}
                                >
                                  <ExternalLink size={13} />
                                  <span>View Details</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={async () => {
                                    setOpenRowMenuId(null);
                                    await openLeadDetail(lead.id);
                                    setModalMode("status");
                                  }}
                                >
                                  <PhoneCall size={13} />
                                  <span>Update Status</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={async () => {
                                    setOpenRowMenuId(null);
                                    await openLeadDetail(lead.id);
                                    setModalMode("assign");
                                  }}
                                >
                                  <UserCheck size={13} />
                                  <span>Assign Owner</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenRowMenuId(null);
                                    handleRetryEmails(lead.id);
                                  }}
                                >
                                  <RefreshCw size={13} />
                                  <span>Retry Emails</span>
                                </button>
                              </div>
                            ) : null}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          <div className="admin-dl-pagination">
            <span>
              Showing {leads.length} of {totalRecords} demo requests
            </span>
            <div className="admin-dl-page-btns">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Previous
              </button>
              <span>
                Page {page} of {totalPages}
              </span>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Next
              </button>
            </div>
          </div>
        </div>

        {/* Right Sticky Lead Details Panel */}
        <aside className="admin-dl-detail-card" aria-label="Lead Details">
          <div className="admin-dl-detail-head">
            <div className="admin-dl-detail-title">
              <span className="admin-dl-detail-badge" aria-hidden="true">
                <Mail size={15} />
              </span>
              <h2>Lead Details</h2>
            </div>

            {selectedLead ? (
              <button
                type="button"
                className="admin-dl-icon-btn"
                onClick={() => setModalMode("full")}
                title="Open full timeline & outbox"
                aria-label="Open full lead timeline"
              >
                <ExternalLink size={14} />
              </button>
            ) : null}
          </div>

          {detailLoading && !selectedLead ? (
            <div className="admin-dl-empty">Loading details...</div>
          ) : !activeSummaryRow ? (
            <div className="admin-dl-empty">Select a lead to inspect details.</div>
          ) : (
            <>
              <div className="admin-dl-detail-id">
                <div className="admin-dl-detail-avatar">
                  {getInitials(activeSummaryRow.name)}
                </div>
                <div style={{ minWidth: 0 }}>
                  <h3>{activeSummaryRow.name}</h3>
                  {activeSummaryRow.email ? (
                    <a href={`mailto:${activeSummaryRow.email}`}>
                      <Mail size={12} />
                      <span>{activeSummaryRow.email}</span>
                    </a>
                  ) : null}
                  {activeSummaryRow.phone ? (
                    <a href={`tel:${activeSummaryRow.phone}`}>
                      <Phone size={12} />
                      <span>{activeSummaryRow.phone}</span>
                    </a>
                  ) : null}
                </div>
              </div>

              <div className="admin-dl-meta-list">
                <div className="admin-dl-meta-row">
                  <span>
                    <Package size={13} /> Product
                  </span>
                  <strong>{activeSummaryRow.productName}</strong>
                </div>
                <div className="admin-dl-meta-row">
                  <span>
                    <Tag size={13} /> Status
                  </span>
                  <span
                    className={`admin-dl-status-pill is-${getStatusSlug(activeSummaryRow.status)}`}
                    style={{ justifySelf: "start" }}
                  >
                    {activeSummaryRow.status}
                  </span>
                </div>
                <div className="admin-dl-meta-row">
                  <span>
                    <Clock3 size={13} /> Reference
                  </span>
                  <strong>{activeSummaryRow.referenceNumber}</strong>
                </div>
                <div className="admin-dl-meta-row">
                  <span>
                    <CalendarClock size={13} /> Submitted
                  </span>
                  <strong>{formatDate(activeSummaryRow.createdAt)}</strong>
                </div>
                {activeSummaryRow.company ? (
                  <div className="admin-dl-meta-row">
                    <span>
                      <Building2 size={13} /> Company
                    </span>
                    <strong>{activeSummaryRow.company}</strong>
                  </div>
                ) : null}
                <div className="admin-dl-meta-row">
                  <span>
                    <UserCheck size={13} /> Assigned
                  </span>
                  <strong>{activeSummaryRow.assignedToUsername || "Unassigned"}</strong>
                </div>
              </div>

              {selectedLead?.message ? (
                <div className="admin-dl-msg-box">{selectedLead.message}</div>
              ) : null}

              <div className="admin-dl-detail-actions">
                <button
                  type="button"
                  className="admin-dl-btn-primary"
                  onClick={() => setModalMode("status")}
                >
                  <PhoneCall size={14} aria-hidden="true" />
                  <span>Update Status</span>
                </button>
                <button
                  type="button"
                  className="admin-dl-btn-outline"
                  onClick={() => setModalMode("assign")}
                >
                  <UserCheck size={14} />
                  <span>Assign</span>
                </button>
                <div className="admin-dl-row-menu-wrap">
                  <button
                    type="button"
                    className="admin-dl-icon-btn"
                    style={{ width: 36, height: 36 }}
                    onClick={() => setDetailMenuOpen((p) => !p)}
                    aria-label="More lead actions"
                  >
                    <MoreHorizontal size={16} />
                  </button>
                  {detailMenuOpen ? (
                    <div className="admin-dl-dropdown-menu" style={{ top: 40 }}>
                      <button
                        type="button"
                        onClick={() => {
                          setDetailMenuOpen(false);
                          setModalMode("full");
                        }}
                      >
                        <ExternalLink size={13} />
                        <span>Timeline &amp; Notes</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setDetailMenuOpen(false);
                          handleRetryEmails();
                        }}
                      >
                        <RefreshCw size={13} />
                        <span>Retry Emails</span>
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>
            </>
          )}
        </aside>
      </div>

      {/* Modals: Update Status / Assign / Add Demo Lead / Full Timeline */}
      {modalMode ? (
        <div
          className="admin-dl-modal-backdrop"
          role="presentation"
          onClick={() => {
            if (!actionBusy) setModalMode(null);
          }}
        >
          <div
            ref={dlModalRef}
            className="admin-dl-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dl-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-dl-modal-head">
              <h3 id="dl-modal-title">
                {modalMode === "add"
                  ? "Add Demo Lead"
                  : modalMode === "assign"
                  ? "Assign Lead Owner"
                  : modalMode === "status"
                  ? "Update Lead Status"
                  : modalMode === "bulk-status"
                  ? `Bulk Update Status (${visibleSelectedIds.length} Lead${visibleSelectedIds.length === 1 ? "" : "s"})`
                  : modalMode === "bulk-assign"
                  ? `Bulk Assign Leads (${visibleSelectedIds.length} Lead${visibleSelectedIds.length === 1 ? "" : "s"})`
                  : `${selectedLead?.referenceNumber || "Lead"} — Activity & Outbox`}
              </h3>
              <button
                type="button"
                className="admin-dl-icon-btn"
                onClick={() => setModalMode(null)}
                aria-label="Close modal"
              >
                <X size={16} />
              </button>
            </div>

            {modalMode === "bulk-status" ? (
              <form className="admin-dl-modal-body" onSubmit={handleBulkStatusSave}>
                <p className="admin-dl-modal-note">
                  Update the pipeline status for <strong>{visibleSelectedIds.length}</strong>{" "}
                  selected demo lead{visibleSelectedIds.length === 1 ? "" : "s"} on the current page.
                </p>
                <label className="admin-dl-field">
                  <span>New Status *</span>
                  <select
                    value={bulkStatusForm.status}
                    onChange={(e) =>
                      setBulkStatusForm((p) => ({ ...p, status: e.target.value }))
                    }
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="admin-dl-field">
                  <span>Follow-Up Date (optional)</span>
                  <input
                    type="date"
                    value={bulkStatusForm.followUpDate}
                    onChange={(e) =>
                      setBulkStatusForm((p) => ({ ...p, followUpDate: e.target.value }))
                    }
                  />
                </label>
                <label className="admin-dl-field">
                  <span>Activity Note (optional)</span>
                  <textarea
                    rows={3}
                    placeholder="Reason for bulk status update..."
                    value={bulkStatusForm.notes}
                    onChange={(e) =>
                      setBulkStatusForm((p) => ({ ...p, notes: e.target.value }))
                    }
                  />
                </label>
                <div className="admin-dl-modal-footer">
                  <button
                    type="button"
                    className="admin-dl-btn-outline"
                    style={{ flex: "none", padding: "0 16px" }}
                    disabled={actionBusy}
                    onClick={() => setModalMode(null)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="admin-dl-btn-primary"
                    style={{ flex: "none", padding: "0 18px" }}
                    disabled={actionBusy}
                  >
                    {actionBusy ? "Updating..." : "Confirm Status Update"}
                  </button>
                </div>
              </form>
            ) : modalMode === "bulk-assign" ? (
              <form className="admin-dl-modal-body" onSubmit={handleBulkAssignSave}>
                <p className="admin-dl-modal-note">
                  Assign an owner for <strong>{visibleSelectedIds.length}</strong> selected demo
                  lead{visibleSelectedIds.length === 1 ? "" : "s"} on the current page.
                </p>
                <label className="admin-dl-field">
                  <span>Assign Owner</span>
                  <select
                    value={bulkAssignForm.assignedToUserId}
                    onChange={(e) =>
                      setBulkAssignForm((p) => ({ ...p, assignedToUserId: e.target.value }))
                    }
                  >
                    <option value="">Unassigned</option>
                    {admins
                      .filter((a) => a.isActive !== false)
                      .map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.username} ({a.email})
                        </option>
                      ))}
                  </select>
                </label>
                <label className="admin-dl-field">
                  <span>Assignment Note (optional)</span>
                  <input
                    type="text"
                    placeholder="Optional handoff notes..."
                    value={bulkAssignForm.notes}
                    onChange={(e) =>
                      setBulkAssignForm((p) => ({ ...p, notes: e.target.value }))
                    }
                  />
                </label>
                <div className="admin-dl-modal-footer">
                  <button
                    type="button"
                    className="admin-dl-btn-outline"
                    style={{ flex: "none", padding: "0 16px" }}
                    disabled={actionBusy}
                    onClick={() => setModalMode(null)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="admin-dl-btn-primary"
                    style={{ flex: "none", padding: "0 18px" }}
                    disabled={actionBusy}
                  >
                    {actionBusy ? "Assigning..." : "Confirm Assignment"}
                  </button>
                </div>
              </form>
            ) : modalMode === "status" ? (
              <form className="admin-dl-modal-body" onSubmit={handleStatusSave}>
                <label className="admin-dl-field">
                  <span>Status</span>
                  <select
                    value={statusForm.status}
                    onChange={(e) => setStatusForm((p) => ({ ...p, status: e.target.value }))}
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="admin-dl-field">
                  <span>Follow-Up Date</span>
                  <input
                    type="date"
                    value={statusForm.followUpDate}
                    onChange={(e) =>
                      setStatusForm((p) => ({ ...p, followUpDate: e.target.value }))
                    }
                  />
                </label>
                <label className="admin-dl-field">
                  <span>Outreach Note</span>
                  <textarea
                    rows={3}
                    placeholder="Call summary or next steps..."
                    value={statusForm.notes}
                    onChange={(e) => setStatusForm((p) => ({ ...p, notes: e.target.value }))}
                  />
                </label>
                <div className="admin-dl-modal-footer">
                  <button
                    type="button"
                    className="admin-dl-btn-outline"
                    style={{ flex: "none", padding: "0 16px" }}
                    onClick={() => setModalMode(null)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="admin-dl-btn-primary"
                    style={{ flex: "none", padding: "0 18px" }}
                    disabled={actionBusy}
                  >
                    {actionBusy ? "Saving..." : "Save Status"}
                  </button>
                </div>
              </form>
            ) : modalMode === "assign" ? (
              <form className="admin-dl-modal-body" onSubmit={handleAssignSave}>
                <label className="admin-dl-field">
                  <span>Assign Owner</span>
                  <select
                    value={assignForm.assignedToUserId}
                    onChange={(e) =>
                      setAssignForm((p) => ({ ...p, assignedToUserId: e.target.value }))
                    }
                  >
                    <option value="">Unassigned</option>
                    {admins.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.username} ({a.email})
                      </option>
                    ))}
                  </select>
                </label>
                <label className="admin-dl-field">
                  <span>Assignment Note</span>
                  <input
                    type="text"
                    placeholder="Optional handoff notes..."
                    value={assignForm.notes}
                    onChange={(e) => setAssignForm((p) => ({ ...p, notes: e.target.value }))}
                  />
                </label>
                <div className="admin-dl-modal-footer">
                  <button
                    type="button"
                    className="admin-dl-btn-outline"
                    style={{ flex: "none", padding: "0 16px" }}
                    onClick={() => setModalMode(null)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="admin-dl-btn-primary"
                    style={{ flex: "none", padding: "0 18px" }}
                    disabled={actionBusy}
                  >
                    {actionBusy ? "Assigning..." : "Save Assignment"}
                  </button>
                </div>
              </form>
            ) : modalMode === "add" ? (
              <form className="admin-dl-modal-body" onSubmit={handleCreateLead}>
                <div className="admin-dl-field-row">
                  <label className="admin-dl-field">
                    <span>Customer Name *</span>
                    <input
                      type="text"
                      value={addForm.name}
                      onChange={(e) => setAddForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder="Full name"
                      required
                    />
                  </label>
                  <label className="admin-dl-field">
                    <span>Product *</span>
                    <select
                      value={addForm.productId}
                      onChange={(e) => setAddForm((p) => ({ ...p, productId: e.target.value }))}
                    >
                      {PIRNAV_PRODUCTS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <div className="admin-dl-field-row">
                  <label className="admin-dl-field">
                    <span>Email *</span>
                    <input
                      type="email"
                      value={addForm.email}
                      onChange={(e) => setAddForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="name@company.com"
                      required
                    />
                  </label>
                  <label className="admin-dl-field">
                    <span>Phone *</span>
                    <input
                      type="tel"
                      value={addForm.phone}
                      onChange={(e) => setAddForm((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="+91 98765 43210"
                      required
                    />
                  </label>
                </div>
                <div className="admin-dl-field-row">
                  <label className="admin-dl-field">
                    <span>Company</span>
                    <input
                      type="text"
                      value={addForm.company}
                      onChange={(e) => setAddForm((p) => ({ ...p, company: e.target.value }))}
                      placeholder="Organization"
                    />
                  </label>
                  <label className="admin-dl-field">
                    <span>Preferred Demo Date</span>
                    <input
                      type="date"
                      value={addForm.preferredDemoDate}
                      onChange={(e) =>
                        setAddForm((p) => ({ ...p, preferredDemoDate: e.target.value }))
                      }
                    />
                  </label>
                </div>
                <label className="admin-dl-field">
                  <span>Requirements</span>
                  <textarea
                    rows={3}
                    value={addForm.message}
                    onChange={(e) => setAddForm((p) => ({ ...p, message: e.target.value }))}
                    placeholder="Product requirements or notes..."
                  />
                </label>
                <div className="admin-dl-modal-footer">
                  <button
                    type="button"
                    className="admin-dl-btn-outline"
                    style={{ flex: "none", padding: "0 16px" }}
                    onClick={() => setModalMode(null)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="admin-dl-btn-primary"
                    style={{ flex: "none", padding: "0 18px" }}
                    disabled={actionBusy}
                  >
                    {actionBusy ? "Creating..." : "Create Demo Lead"}
                  </button>
                </div>
              </form>
            ) : (
              <div className="admin-dl-modal-body">
                <form className="admin-dl-field" onSubmit={handleAddNote}>
                  <span>Add Follow-Up Note</span>
                  <div style={{ display: "flex", gap: 8 }}>
                    <input
                      type="text"
                      placeholder="Record call or demo update..."
                      value={activityNote}
                      onChange={(e) => setActivityNote(e.target.value)}
                    />
                    <input
                      type="date"
                      style={{ width: 150 }}
                      value={activityFollowUp}
                      onChange={(e) => setActivityFollowUp(e.target.value)}
                    />
                    <button
                      type="submit"
                      className="admin-dl-btn-primary"
                      style={{ flex: "none", padding: "0 14px" }}
                      disabled={actionBusy}
                    >
                      Save
                    </button>
                  </div>
                </form>

                <div>
                  <strong style={{ fontSize: 12.5, color: "#0f2544" }}>Activity History</strong>
                  <div className="admin-dl-timeline" style={{ marginTop: 6 }}>
                    {(selectedLead?.activities || []).length === 0 ? (
                      <div className="admin-dl-timeline-item">No activities recorded yet.</div>
                    ) : (
                      (selectedLead?.activities || []).map((act) => (
                        <div key={act.id} className="admin-dl-timeline-item">
                          <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
                            <span>{act.actionType || "Note"}</span>
                            <small style={{ color: "#64748b" }}>{formatDateTime(act.createdAt)}</small>
                          </div>
                          {act.notes ? <div style={{ marginTop: 3 }}>{act.notes}</div> : null}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default DemoLeads;
