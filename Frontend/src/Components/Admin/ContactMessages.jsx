import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CheckCheck,
  CheckCircle2,
  Eye,
  Filter,
  Layers,
  Mail,
  MailOpen,
  MoreHorizontal,
  Reply,
  Search,
  Trash2,
  X,
} from "lucide-react";
import "./Admin.css";
import "./ContactMessages.css";
import { buildApiUrl } from "../../config/api";
import { useModalFocus } from "../../hooks/useModalFocus";

const API_BASE = buildApiUrl("Contact");

const normalizeList = (data) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.$values)) return data.$values;
  if (Array.isArray(data?.messages)) return data.messages;
  return [];
};

const normalizeStatus = (status) => {
  const s = String(status || "unread").trim().toLowerCase();
  if (s === "replied") return "Replied";
  if (s === "read") return "Read";
  return "Unread";
};

const getInitials = (name = "") => {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "CM";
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

const ContactMessages = () => {
  const navigate = useNavigate();
  const filterRef = useRef(null);

  const [messages, setMessages] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const [selected, setSelected] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const deleteModalRef = useRef(null);
  const deleteCancelRef = useRef(null);

  useModalFocus({
    isOpen: Boolean(deleteTarget),
    onClose: () => {
      if (!busy) setDeleteTarget(null);
    },
    modalRef: deleteModalRef,
    initialFocusRef: deleteCancelRef,
    disableEscape: busy,
  });
  const [notice, setNotice] = useState(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const [openRowMenuId, setOpenRowMenuId] = useState(null);
  const [detailMenuOpen, setDetailMenuOpen] = useState(false);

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

  const fetchMessages = useCallback(async () => {
    const headers = getHeaders();
    if (!headers) return;

    try {
      setLoading(true);
      const res = await fetch(API_BASE, { headers });
      if (res.status === 401) {
        navigate("/admin-login");
        return;
      }
      const data = await res.json();
      const list = normalizeList(data);
      setMessages(list);
      setSelected((prev) => {
        if (list.length === 0) return null;
        if (prev) {
          const match = list.find((m) => m.id === prev.id);
          if (match) return match;
        }
        return list[0];
      });
    } catch (err) {
      console.error("Load error", err);
      setNotice({ type: "error", text: "Unable to load contact messages." });
    } finally {
      setLoading(false);
    }
  }, [getHeaders, navigate]);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (filterRef.current && !filterRef.current.contains(e.target)) {
        setFilterOpen(false);
      }
      if (!e.target.closest?.(".admin-msg-menu-wrap")) {
        setOpenRowMenuId(null);
        setDetailMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    if (!notice) return undefined;
    const t = setTimeout(() => setNotice(null), 4200);
    return () => clearTimeout(t);
  }, [notice]);

  const openMessage = async (msg) => {
    setSelected(msg);
    if (normalizeStatus(msg.status) !== "Unread") return;

    const headers = getHeaders();
    if (!headers) return;
    try {
      await fetch(`${API_BASE}/mark-read/${msg.id}`, { method: "PUT", headers });
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, status: "Read" } : m))
      );
      setSelected((prev) => (prev?.id === msg.id ? { ...prev, status: "Read" } : prev));
    } catch (err) {
      console.error("Mark read error", err);
    }
  };

  const markAsReplied = async (msg) => {
    const headers = getHeaders();
    if (!headers || !msg) return;
    try {
      setBusy(true);
      const res = await fetch(`${API_BASE}/mark-replied/${msg.id}`, {
        method: "PUT",
        headers,
      });
      if (!res.ok) throw new Error("Unable to mark message as replied.");
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, status: "Replied" } : m))
      );
      setSelected((prev) => (prev?.id === msg.id ? { ...prev, status: "Replied" } : prev));
      setNotice({ type: "success", text: `Marked message from ${msg.name} as Replied.` });
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    } finally {
      setBusy(false);
    }
  };

  const handleMarkAllRead = async () => {
    const headers = getHeaders();
    if (!headers) return;
    try {
      setBusy(true);
      const res = await fetch(`${API_BASE}/mark-all-read`, { method: "PUT", headers });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Unable to mark all as read.");
      setMessages((prev) =>
        prev.map((m) => (normalizeStatus(m.status) === "Unread" ? { ...m, status: "Read" } : m))
      );
      setSelected((prev) =>
        prev && normalizeStatus(prev.status) === "Unread" ? { ...prev, status: "Read" } : prev
      );
      setNotice({ type: "success", text: data?.message || "All unread messages marked as Read." });
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const headers = getHeaders();
    if (!headers) return;
    try {
      setBusy(true);
      const res = await fetch(`${API_BASE}/${deleteTarget.id}`, {
        method: "DELETE",
        headers,
      });
      if (!res.ok) throw new Error("Delete failed");
      const remaining = messages.filter((m) => m.id !== deleteTarget.id);
      setMessages(remaining);
      if (selected?.id === deleteTarget.id) setSelected(remaining[0] || null);
      setNotice({ type: "success", text: "Message deleted." });
      setDeleteTarget(null);
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    } finally {
      setBusy(false);
    }
  };

  const counts = useMemo(() => {
    let unread = 0;
    let read = 0;
    let replied = 0;
    for (const m of messages) {
      const s = normalizeStatus(m.status);
      if (s === "Unread") unread += 1;
      else if (s === "Replied") replied += 1;
      else read += 1;
    }
    return { total: messages.length, unread, read, replied };
  }, [messages]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return messages.filter((m) => {
      const st = normalizeStatus(m.status);
      if (statusFilter !== "all" && st !== statusFilter) return false;

      if (q) {
        const hay = `${m.name || ""} ${m.email || ""} ${m.subject || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      const rawDate = m.createdDate;
      if (dateFilter !== "all" || fromDate || toDate) {
        if (!rawDate) return false;
        const msgDate = new Date(rawDate);
        if (Number.isNaN(msgDate.getTime())) return false;

        const now = new Date();
        const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const startOfTomorrow = new Date(startOfToday);
        startOfTomorrow.setDate(startOfTomorrow.getDate() + 1);

        if (dateFilter === "today" && (msgDate < startOfToday || msgDate >= startOfTomorrow)) {
          return false;
        }
        if (dateFilter === "last7") {
          const start7 = new Date(startOfToday);
          start7.setDate(start7.getDate() - 6);
          if (msgDate < start7 || msgDate >= startOfTomorrow) return false;
        }
        if (dateFilter === "month") {
          const startMonth = new Date(now.getFullYear(), now.getMonth(), 1);
          if (msgDate < startMonth || msgDate >= startOfTomorrow) return false;
        }
        if (fromDate && msgDate < new Date(`${fromDate}T00:00:00`)) return false;
        if (toDate && msgDate > new Date(`${toDate}T23:59:59.999`)) return false;
      }

      return true;
    });
  }, [messages, statusFilter, search, dateFilter, fromDate, toDate]);

  const kpiCards = [
    { key: "Unread", label: "Unread Messages", value: counts.unread, icon: Mail, tone: "unread" },
    { key: "all", label: "Total Messages", value: counts.total, icon: Layers, tone: "total" },
    { key: "Read", label: "Read", value: counts.read, icon: CheckCircle2, tone: "read" },
    { key: "Replied", label: "Replied", value: counts.replied, icon: Reply, tone: "replied" },
  ];

  const tabs = [
    { key: "all", label: `All Messages (${counts.total})` },
    { key: "Unread", label: `Unread (${counts.unread})` },
    { key: "Read", label: `Read (${counts.read})` },
    { key: "Replied", label: `Replied (${counts.replied})` },
  ];

  const hasDateFilters = dateFilter !== "all" || fromDate !== "" || toDate !== "";

  return (
    <div className="admin-msg-page">
      {/* Header Row + 4 Pastel KPI Cards */}
      <header className="admin-msg-header">
        <div className="admin-msg-title-block">
          <span className="admin-msg-title-icon" aria-hidden="true">
            <Mail size={22} />
          </span>
          <div>
            <h1>Contact Messages</h1>
            <p>Customer inquiries and general communication from the website.</p>
          </div>
        </div>

        <div className="admin-msg-kpi-row">
          {kpiCards.map((kpi) => {
            const Icon = kpi.icon;
            const isActive = statusFilter === kpi.key && kpi.key !== "all";
            return (
              <button
                key={kpi.label}
                type="button"
                className={`admin-msg-kpi-card is-${kpi.tone} ${isActive ? "is-active" : ""}`}
                onClick={() =>
                  setStatusFilter((prev) =>
                    kpi.key === "all" ? "all" : prev === kpi.key ? "all" : kpi.key
                  )
                }
              >
                <span className="admin-msg-kpi-icon" aria-hidden="true">
                  <Icon size={18} />
                </span>
                <span className="admin-msg-kpi-copy">
                  <strong>{kpi.value}</strong>
                  <span>{kpi.label}</span>
                </span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Toolbar: Tabs + Search + Date Filter + Mark All as Read */}
      <div className="admin-msg-toolbar">
        <div className="admin-msg-tabs" role="tablist" aria-label="Filter contact messages">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={statusFilter === tab.key}
              className={`admin-msg-tab ${statusFilter === tab.key ? "is-active" : ""}`}
              onClick={() => setStatusFilter(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="admin-msg-toolbar-right">
          <div className="admin-msg-search">
            <Search size={15} aria-hidden="true" />
            <input
              type="search"
              placeholder="Search by sender, subject or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search contact messages"
            />
          </div>

          <div className="admin-msg-filter-wrap" ref={filterRef}>
            <button
              type="button"
              className={`admin-msg-icon-btn ${filterOpen || hasDateFilters ? "is-active" : ""}`}
              onClick={() => setFilterOpen((p) => !p)}
              title="Date filters"
              aria-label="Toggle date filters"
            >
              <Filter size={15} />
            </button>

            {filterOpen ? (
              <div className="admin-msg-filter-popover">
                <label>
                  <span>Quick Range</span>
                  <select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)}>
                    <option value="all">All Dates</option>
                    <option value="today">Today</option>
                    <option value="last7">Last 7 Days</option>
                    <option value="month">This Month</option>
                  </select>
                </label>
                <label>
                  <span>From Date</span>
                  <input
                    type="date"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                  />
                </label>
                <label>
                  <span>To Date</span>
                  <input
                    type="date"
                    value={toDate}
                    min={fromDate || undefined}
                    onChange={(e) => setToDate(e.target.value)}
                  />
                </label>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                  <button
                    type="button"
                    className="admin-msg-btn-outline"
                    onClick={() => {
                      setDateFilter("all");
                      setFromDate("");
                      setToDate("");
                      setFilterOpen(false);
                    }}
                  >
                    Reset
                  </button>
                  <button
                    type="button"
                    className="admin-msg-reply-btn"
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
            className="admin-msg-markall-btn"
            onClick={handleMarkAllRead}
            disabled={busy || counts.unread === 0}
          >
            <CheckCheck size={15} aria-hidden="true" />
            <span>Mark All as Read</span>
          </button>
        </div>
      </div>

      {notice ? (
        <div role="status" aria-live="polite" className={`admin-msg-toast is-${notice.type}`}>
          <span>{notice.text}</span>
          <button type="button" onClick={() => setNotice(null)} aria-label="Dismiss notification">
            <X size={14} />
          </button>
        </div>
      ) : null}

      {/* Split Workspace */}
      <div className="admin-msg-workspace">
        <div className="admin-msg-table-card">
          {loading ? (
            <div className="admin-msg-empty">Loading contact messages...</div>
          ) : filtered.length === 0 ? (
            <div className="admin-msg-empty">
              <MailOpen size={28} aria-hidden="true" />
              <strong>No messages found</strong>
              <span>Try clearing your search or status filter.</span>
            </div>
          ) : (
            <div className="admin-msg-table-scroll">
              <table className="admin-msg-table">
                <thead>
                  <tr>
                    <th style={{ width: 34 }}>
                      <input
                        type="checkbox"
                        checked={filtered.length > 0 && selectedIds.length === filtered.length}
                        onChange={() =>
                          setSelectedIds((prev) =>
                            prev.length === filtered.length ? [] : filtered.map((m) => m.id)
                          )
                        }
                        aria-label="Select all messages"
                      />
                    </th>
                    <th>Sender</th>
                    <th>Subject</th>
                    <th>Received</th>
                    <th>Status</th>
                    <th style={{ width: 48 }} />
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((m) => {
                    const st = normalizeStatus(m.status);
                    const isSelected = selected?.id === m.id;
                    return (
                      <tr
                        key={m.id}
                        className={isSelected ? "is-selected" : ""}
                        onClick={() => openMessage(m)}
                      >
                        <td onClick={(e) => e.stopPropagation()}>
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(m.id)}
                            onChange={() =>
                              setSelectedIds((prev) =>
                                prev.includes(m.id)
                                  ? prev.filter((id) => id !== m.id)
                                  : [...prev, m.id]
                              )
                            }
                            aria-label={`Select message from ${m.name}`}
                          />
                        </td>
                        <td>
                          <div className="admin-msg-sender-cell">
                            <span className="admin-msg-mini-avatar">{getInitials(m.name)}</span>
                            <div className="admin-msg-sender-copy">
                              <strong>{m.name}</strong>
                              <small>{m.email}</small>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="admin-msg-subj-copy">
                            <strong>{m.subject || "(No subject)"}</strong>
                            <small>{m.message || ""}</small>
                          </div>
                        </td>
                        <td style={{ whiteSpace: "nowrap" }}>{formatDate(m.createdDate)}</td>
                        <td>
                          <span className={`admin-msg-status-pill is-${st.toLowerCase()}`}>
                            {st}
                          </span>
                        </td>
                        <td onClick={(e) => e.stopPropagation()}>
                          <div className="admin-msg-menu-wrap">
                            <button
                              type="button"
                              className="admin-msg-icon-btn"
                              style={{ width: 30, height: 30 }}
                              onClick={() =>
                                setOpenRowMenuId((prev) => (prev === m.id ? null : m.id))
                              }
                              aria-label={`Actions for ${m.name}`}
                            >
                              <MoreHorizontal size={15} />
                            </button>
                            {openRowMenuId === m.id ? (
                              <div className="admin-msg-dropdown-menu" style={{ top: 34 }}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenRowMenuId(null);
                                    openMessage(m);
                                  }}
                                >
                                  <Eye size={13} />
                                  <span>View Message</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenRowMenuId(null);
                                    markAsReplied(m);
                                  }}
                                >
                                  <Reply size={13} />
                                  <span>Mark as Replied</span>
                                </button>
                                <button
                                  type="button"
                                  className="is-danger"
                                  onClick={() => {
                                    setOpenRowMenuId(null);
                                    setDeleteTarget(m);
                                  }}
                                >
                                  <Trash2 size={13} />
                                  <span>Delete</span>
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
        </div>

        {/* Right Sticky Message Details Panel */}
        <aside className="admin-msg-detail-card" aria-label="Message Details">
          <div className="admin-msg-detail-head">
            <div className="admin-msg-detail-title">
              <span className="admin-msg-detail-badge" aria-hidden="true">
                <Mail size={15} />
              </span>
              <h2>Message Details</h2>
            </div>

            {selected ? (
              <div className="admin-msg-detail-head-actions">
                <button
                  type="button"
                  className="admin-msg-reply-btn"
                  onClick={() => {
                    window.location.href = `mailto:${selected.email}?subject=${encodeURIComponent(
                      `Re: ${selected.subject || "Your Inquiry"}`
                    )}`;
                    markAsReplied(selected);
                  }}
                >
                  <Reply size={13} />
                  <span>Reply</span>
                </button>
                <div className="admin-msg-menu-wrap">
                  <button
                    type="button"
                    className="admin-msg-icon-btn"
                    style={{ width: 32, height: 32 }}
                    onClick={() => setDetailMenuOpen((p) => !p)}
                    aria-label="More message actions"
                  >
                    <MoreHorizontal size={15} />
                  </button>
                  {detailMenuOpen ? (
                    <div className="admin-msg-dropdown-menu" style={{ top: 36 }}>
                      <button
                        type="button"
                        onClick={() => {
                          setDetailMenuOpen(false);
                          markAsReplied(selected);
                        }}
                      >
                        <CheckCircle2 size={13} />
                        <span>Mark as Replied</span>
                      </button>
                      <button
                        type="button"
                        className="is-danger"
                        onClick={() => {
                          setDetailMenuOpen(false);
                          setDeleteTarget(selected);
                        }}
                      >
                        <Trash2 size={13} />
                        <span>Delete Message</span>
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>

          {!selected ? (
            <div className="admin-msg-empty">Select a message to read its full contents.</div>
          ) : (
            <>
              <div className="admin-msg-detail-sender">
                <div className="admin-msg-detail-sender-left">
                  <div className="admin-msg-detail-avatar">{getInitials(selected.name)}</div>
                  <div style={{ minWidth: 0 }}>
                    <h3>{selected.name}</h3>
                    <a href={`mailto:${selected.email}`}>{selected.email}</a>
                  </div>
                </div>
                <span className="admin-msg-detail-date">
                  {formatDateTime(selected.createdDate)}
                </span>
              </div>

              <div className="admin-msg-subject-line">
                <span>Subject:</span>
                <strong>{selected.subject || "(No subject)"}</strong>
              </div>

              <div className="admin-msg-body-box">{selected.message}</div>
            </>
          )}
        </aside>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteTarget ? (
        <div
          className="admin-msg-modal-backdrop"
          role="presentation"
          onClick={() => {
            if (!busy) setDeleteTarget(null);
          }}
        >
          <div
            ref={deleteModalRef}
            className="admin-msg-modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="msg-delete-title"
            aria-describedby="msg-delete-desc"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="msg-delete-title">Delete Message</h3>
            <p id="msg-delete-desc">
              Are you sure you want to permanently delete the inquiry from{" "}
              <strong>{deleteTarget.name}</strong>?
            </p>
            <div className="admin-msg-modal-footer">
              <button
                ref={deleteCancelRef}
                type="button"
                className="admin-msg-btn-outline"
                onClick={() => setDeleteTarget(null)}
                disabled={busy}
              >
                Cancel
              </button>
              <button
                type="button"
                className="admin-msg-btn-danger"
                onClick={handleDelete}
                disabled={busy}
              >
                {busy ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default ContactMessages;
