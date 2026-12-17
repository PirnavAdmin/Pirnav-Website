import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  Edit3,
  Eye,
  EyeOff,
  KeyRound,
  MoreHorizontal,
  PauseCircle,
  Plus,
  Search,
  Trash2,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./Admin.css";
import "./AdminUsers.css";
import { buildApiUrl } from "../../config/api";
import { LIMITS, normalizeEmailInput, validateEmail } from "../../utils/formValidation";
import { useModalFocus } from "../../hooks/useModalFocus";

const ADMIN_API = buildApiUrl("Admin");
const EMAIL_MAX_LENGTH = LIMITS.emailMax;
const PASSWORD_MIN_LENGTH = 8;
const PASSWORD_MAX_LENGTH = 64;
const USERNAME_ALLOWED_PATTERN = /^[A-Za-z0-9 ]+$/;

const ADMIN_ENDPOINTS = {
  register: `${ADMIN_API}/register`,
  admins: `${ADMIN_API}/admins`,
  updateAdmin: (id) => `${ADMIN_API}/update-admin/${id}`,
  resetPassword: (id) => `${ADMIN_API}/admin-reset-password/${id}`,
  toggleStatus: (id) => `${ADMIN_API}/toggle-status/${id}`,
  deleteAdmin: (id) => `${ADMIN_API}/delete-admin/${id}`,
};

const getUsernameError = (value) => {
  const trimmed = value.trim();
  if (!trimmed) return "Username is required";
  if (trimmed.length < 2) return "Username must be at least 2 characters";
  if (trimmed.length > 80) return "Username must be 80 characters or less";
  if (!USERNAME_ALLOWED_PATTERN.test(trimmed)) {
    return "Username can only contain letters, numbers and spaces";
  }
  return "";
};

const getEmailError = (value) => {
  const trimmed = normalizeEmailInput(value);
  if (!trimmed) return "Email is required";
  if (trimmed.length > EMAIL_MAX_LENGTH) {
    return `Email must be ${EMAIL_MAX_LENGTH} characters or less`;
  }
  return validateEmail(trimmed);
};

const getPasswordError = (value) => {
  if (!value.trim()) return "Password is required";
  if (value.length < PASSWORD_MIN_LENGTH) {
    return `Password must be at least ${PASSWORD_MIN_LENGTH} characters`;
  }
  if (value.length > PASSWORD_MAX_LENGTH) {
    return `Password must be ${PASSWORD_MAX_LENGTH} characters or less`;
  }
  return "";
};

const getConfirmPasswordError = (value, password) => {
  if (!value.trim()) return "Confirm password is required";
  if (value !== password) return "Passwords do not match";
  return "";
};

const getPasswordStrength = (value) => {
  if (!value) return "";
  const checks = [
    value.length >= PASSWORD_MIN_LENGTH,
    /[a-z]/.test(value),
    /[A-Z]/.test(value),
    /\d/.test(value),
    /[^A-Za-z0-9]/.test(value),
    value.length >= 12,
  ];
  const score = checks.filter(Boolean).length;
  if (score >= 5) return "strong";
  if (score >= 3) return "medium";
  return "weak";
};

const formatDate = (value) => {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getInitial = (name = "") => String(name).trim().charAt(0).toUpperCase() || "A";

const AdminUsers = () => {
  const navigate = useNavigate();
  const usernameInputRef = useRef(null);

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [admins, setAdmins] = useState([]);
  const [formErrors, setFormErrors] = useState({});
  const [notice, setNotice] = useState(null);
  const [saving, setSaving] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [openMenuId, setOpenMenuId] = useState(null);

  const [editTarget, setEditTarget] = useState(null);
  const [editForm, setEditForm] = useState({ username: "", email: "" });
  const [editModalError, setEditModalError] = useState("");
  const [resetTarget, setResetTarget] = useState(null);
  const [resetPasswordVal, setResetPasswordVal] = useState("");
  const [resetModalError, setResetModalError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteModalError, setDeleteModalError] = useState("");
  const [actionBusy, setActionBusy] = useState(false);

  const editModalRef = useRef(null);
  const resetModalRef = useRef(null);
  const deleteModalRef = useRef(null);
  const deleteCancelRef = useRef(null);

  useModalFocus({
    isOpen: Boolean(editTarget),
    onClose: () => {
      if (!actionBusy) {
        setEditTarget(null);
        setEditModalError("");
      }
    },
    modalRef: editModalRef,
    disableEscape: actionBusy,
  });

  useModalFocus({
    isOpen: Boolean(resetTarget),
    onClose: () => {
      if (!actionBusy) {
        setResetTarget(null);
        setResetModalError("");
      }
    },
    modalRef: resetModalRef,
    disableEscape: actionBusy,
  });

  useModalFocus({
    isOpen: Boolean(deleteTarget),
    onClose: () => {
      if (!actionBusy) {
        setDeleteTarget(null);
        setDeleteModalError("");
      }
    },
    modalRef: deleteModalRef,
    initialFocusRef: deleteCancelRef,
    disableEscape: actionBusy,
  });

  const passwordStrength = getPasswordStrength(form.password);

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

  const normalizeAdmin = (item) => {
    const isActive =
      typeof item.isActive === "boolean"
        ? item.isActive
        : String(item.status || "Active").toLowerCase() !== "inactive";
    return {
      id: item.id ?? item.adminId ?? item.userId ?? item.email,
      username: item.username ?? item.name ?? item.userName ?? "Admin",
      email: item.email ?? "No email",
      role: item.role ?? "Admin",
      isActive,
      status: isActive ? "Active" : "Inactive",
      createdDate: item.createdDate ?? item.createdAt ?? null,
    };
  };

  const fetchAdmins = useCallback(async () => {
    const headers = getHeaders();
    if (!headers) return;
    try {
      const response = await fetch(ADMIN_ENDPOINTS.admins, { headers });
      if (response.status === 401) {
        navigate("/admin-login");
        return;
      }
      if (!response.ok) throw new Error("Failed to fetch admin users");
      const data = await response.json();
      const list = Array.isArray(data) ? data : data?.data || data?.admins || [];
      setAdmins(list.map(normalizeAdmin));
    } catch (error) {
      console.error("Admin users fetch error:", error);
    }
  }, [getHeaders, navigate]);

  useEffect(() => {
    fetchAdmins();
  }, [fetchAdmins]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (!e.target.closest?.(".admin-usr-menu-wrap")) {
        setOpenMenuId(null);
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

  const getFieldError = (name, value, values = form) => {
    if (name === "username") return getUsernameError(value);
    if (name === "email") return getEmailError(value);
    if (name === "password") return getPasswordError(value);
    if (name === "confirmPassword") return getConfirmPasswordError(value, values.password);
    return "";
  };

  const validateForm = () => {
    const nextErrors = {
      username: getUsernameError(form.username),
      email: getEmailError(form.email),
      password: getPasswordError(form.password),
      confirmPassword: getConfirmPasswordError(form.confirmPassword, form.password),
    };
    Object.keys(nextErrors).forEach((k) => {
      if (!nextErrors[k]) delete nextErrors[k];
    });
    setFormErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextValue = name === "email" ? normalizeEmailInput(value) : value;
    const nextForm = { ...form, [name]: nextValue };
    const fieldError = getFieldError(name, nextValue, nextForm);
    setForm(nextForm);
    setFormErrors((prev) => ({
      ...prev,
      [name]: fieldError,
      ...(name === "password" && nextForm.confirmPassword
        ? { confirmPassword: getConfirmPasswordError(nextForm.confirmPassword, nextForm.password) }
        : {}),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const headers = getHeaders();
    if (!headers) return;

    setSaving(true);
    setNotice(null);
    try {
      const response = await fetch(ADMIN_ENDPOINTS.register, {
        method: "POST",
        headers,
        body: JSON.stringify({
          username: form.username.trim(),
          email: normalizeEmailInput(form.email),
          password: form.password,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.status === 401) {
        navigate("/admin-login");
        return;
      }
      if (!response.ok || data?.success === false) {
        throw new Error(data?.message || "Failed to create admin user.");
      }

      setForm({ username: "", email: "", password: "", confirmPassword: "" });
      setFormErrors({});
      setNotice({ type: "success", text: data?.message || "Admin created successfully." });
      await fetchAdmins();
    } catch (err) {
      setNotice({ type: "error", text: err.message || "Error creating admin." });
    } finally {
      setSaving(false);
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!editTarget) return;
    setEditModalError("");
    const uErr = getUsernameError(editForm.username);
    const eErr = getEmailError(editForm.email);
    if (uErr || eErr) {
      setEditModalError(uErr || eErr);
      return;
    }

    const headers = getHeaders();
    if (!headers) return;

    try {
      setActionBusy(true);
      const res = await fetch(ADMIN_ENDPOINTS.updateAdmin(editTarget.id), {
        method: "PUT",
        headers,
        body: JSON.stringify({
          username: editForm.username.trim(),
          email: normalizeEmailInput(editForm.email),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.success === false) {
        throw new Error(data?.message || "Unable to update admin user.");
      }
      setEditTarget(null);
      setEditModalError("");
      setNotice({ type: "success", text: data?.message || "Admin user updated." });
      await fetchAdmins();
    } catch (err) {
      setEditModalError(err.message || "Unable to update admin user.");
    } finally {
      setActionBusy(false);
    }
  };

  const handleResetPasswordSubmit = async (e) => {
    e.preventDefault();
    if (!resetTarget) return;
    setResetModalError("");
    const pwErr = getPasswordError(resetPasswordVal);
    if (pwErr) {
      setResetModalError(pwErr);
      return;
    }

    const headers = getHeaders();
    if (!headers) return;

    try {
      setActionBusy(true);
      const res = await fetch(ADMIN_ENDPOINTS.resetPassword(resetTarget.id), {
        method: "PUT",
        headers,
        body: JSON.stringify({ newPassword: resetPasswordVal }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.success === false) {
        throw new Error(data?.message || "Unable to reset password.");
      }
      setResetTarget(null);
      setResetModalError("");
      setResetPasswordVal("");
      setNotice({ type: "success", text: data?.message || "Password reset successfully." });
    } catch (err) {
      setResetModalError(err.message || "Unable to reset password.");
    } finally {
      setActionBusy(false);
    }
  };

  const handleToggleStatus = async (user) => {
    const headers = getHeaders();
    if (!headers) return;

    try {
      setActionBusy(true);
      const res = await fetch(ADMIN_ENDPOINTS.toggleStatus(user.id), {
        method: "PATCH",
        headers,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.success === false) {
        throw new Error(data?.message || "Unable to change user status.");
      }
      setNotice({ type: "success", text: data?.message || "User status updated." });
      await fetchAdmins();
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    } finally {
      setActionBusy(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    const headers = getHeaders();
    if (!headers) return;

    try {
      setActionBusy(true);
      setDeleteModalError("");
      const res = await fetch(ADMIN_ENDPOINTS.deleteAdmin(deleteTarget.id), {
        method: "DELETE",
        headers,
      });
      if (res.status === 401) {
        setDeleteTarget(null);
        navigate("/admin-login");
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (res.status === 403) {
        const msg = data?.message || "Only a SuperAdmin can delete admin users.";
        setDeleteTarget(null);
        setNotice({ type: "error", text: msg });
        return;
      }
      if (!res.ok || data?.success === false) {
        throw new Error(data?.message || "Unable to delete admin user.");
      }
      setDeleteTarget(null);
      setNotice({ type: "success", text: data?.message || "Admin user deleted." });
      await fetchAdmins();
    } catch (err) {
      setDeleteModalError(err.message);
      setNotice({ type: "error", text: err.message });
    } finally {
      setActionBusy(false);
    }
  };

  const stats = useMemo(() => {
    let active = 0;
    let inactive = 0;
    for (const a of admins) {
      if (a.isActive) active += 1;
      else inactive += 1;
    }
    return { total: admins.length, active, inactive };
  }, [admins]);

  const filteredAdmins = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return admins.filter((a) => {
      if (statusFilter === "Active" && !a.isActive) return false;
      if (statusFilter === "Inactive" && a.isActive) return false;
      if (q) {
        const hay = `${a.username} ${a.email} ${a.role}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [admins, searchQuery, statusFilter]);

  return (
    <div className="admin-usr-page">
      {/* Header Row + 4 KPI Cards + Add Admin User CTA */}
      <header className="admin-usr-header">
        <div className="admin-usr-title-block">
          <span className="admin-usr-title-icon" aria-hidden="true">
            <UserPlus size={22} />
          </span>
          <div>
            <h1>Admin Users</h1>
            <p>Manage admin access, roles, and account status.</p>
          </div>
        </div>

        <div className="admin-usr-kpi-row">
          <button
            type="button"
            className="admin-usr-kpi-card is-total"
            onClick={() => setStatusFilter("all")}
          >
            <span className="admin-usr-kpi-icon" aria-hidden="true">
              <Users size={17} />
            </span>
            <span className="admin-usr-kpi-copy">
              <strong>{stats.total}</strong>
              <span>Total Users</span>
            </span>
          </button>

          <button
            type="button"
            className={`admin-usr-kpi-card is-active-tone ${
              statusFilter === "Active" ? "is-active" : ""
            }`}
            onClick={() =>
              setStatusFilter((prev) => (prev === "Active" ? "all" : "Active"))
            }
          >
            <span className="admin-usr-kpi-icon" aria-hidden="true">
              <CheckCircle2 size={17} />
            </span>
            <span className="admin-usr-kpi-copy">
              <strong>{stats.active}</strong>
              <span>Active</span>
            </span>
          </button>

          <button
            type="button"
            className={`admin-usr-kpi-card is-inactive-tone ${
              statusFilter === "Inactive" ? "is-active" : ""
            }`}
            onClick={() =>
              setStatusFilter((prev) => (prev === "Inactive" ? "all" : "Inactive"))
            }
          >
            <span className="admin-usr-kpi-icon" aria-hidden="true">
              <PauseCircle size={17} />
            </span>
            <span className="admin-usr-kpi-copy">
              <strong>{stats.inactive}</strong>
              <span>Inactive</span>
            </span>
          </button>
        </div>

        <button
          type="button"
          className="admin-usr-cta-btn"
          onClick={() => usernameInputRef.current?.focus()}
        >
          <Plus size={15} aria-hidden="true" />
          <span>Add Admin User</span>
        </button>
      </header>

      {notice ? (
        <div role="status" aria-live="polite" className={`admin-usr-toast is-${notice.type}`}>
          <span>{notice.text}</span>
          <button type="button" onClick={() => setNotice(null)} aria-label="Dismiss notification">
            <X size={14} />
          </button>
        </div>
      ) : null}

      {/* 2-Column Workspace */}
      <div className="admin-usr-workspace">
        {/* Left Card: Register Admin User */}
        <section className="admin-usr-card admin-usr-reg-card" aria-label="Register Admin User">
          <div className="admin-usr-card-head">
            <span className="admin-usr-card-badge" aria-hidden="true">
              <UserPlus size={16} />
            </span>
            <h2>Register Admin User</h2>
          </div>

          <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div className="admin-usr-form-grid">
              <label className="admin-usr-field">
                <span>
                  Username <em>*</em>
                </span>
                <div className="admin-usr-input-wrap">
                  <input
                    ref={usernameInputRef}
                    name="username"
                    type="text"
                    placeholder="Enter username"
                    value={form.username}
                    onChange={handleChange}
                  />
                </div>
                {formErrors.username ? (
                  <small className="admin-usr-field-err">{formErrors.username}</small>
                ) : null}
              </label>

              <label className="admin-usr-field">
                <span>
                  Email <em>*</em>
                </span>
                <div className="admin-usr-input-wrap">
                  <input
                    name="email"
                    type="email"
                    placeholder="Enter email address"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>
                {formErrors.email ? (
                  <small className="admin-usr-field-err">{formErrors.email}</small>
                ) : null}
              </label>

              <label className="admin-usr-field">
                <span>
                  Password <em>*</em>
                </span>
                <div className="admin-usr-input-wrap has-toggle">
                  <input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter password"
                    value={form.password}
                    onChange={handleChange}
                  />
                  <button
                    type="button"
                    className="admin-usr-eye-btn"
                    onClick={() => setShowPassword((p) => !p)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
                {formErrors.password ? (
                  <small className="admin-usr-field-err">{formErrors.password}</small>
                ) : null}
              </label>

              <label className="admin-usr-field">
                <span>
                  Confirm Password <em>*</em>
                </span>
                <div className="admin-usr-input-wrap has-toggle">
                  <input
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                  />
                  <button
                    type="button"
                    className="admin-usr-eye-btn"
                    onClick={() => setShowConfirmPassword((p) => !p)}
                    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                  >
                    {showConfirmPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
                {formErrors.confirmPassword ? (
                  <small className="admin-usr-field-err">{formErrors.confirmPassword}</small>
                ) : null}
              </label>
            </div>

            {passwordStrength ? (
              <div className="admin-usr-strength">
                <div className="admin-usr-strength-bar">
                  <div className={`admin-usr-strength-fill is-${passwordStrength}`} />
                </div>
                <span style={{ textTransform: "capitalize", color: "#475569" }}>
                  {passwordStrength}
                </span>
              </div>
            ) : null}

            <button type="submit" className="admin-usr-submit-btn" disabled={saving}>
              <UserPlus size={15} aria-hidden="true" />
              <span>{saving ? "Creating..." : "Create Admin User"}</span>
            </button>
          </form>
        </section>

        {/* Right Card: Admin Users Table */}
        <section className="admin-usr-card" aria-label="Admin Users Table">
          <div className="admin-usr-table-head">
            <div className="admin-usr-card-head">
              <span className="admin-usr-card-badge" aria-hidden="true">
                <Users size={16} />
              </span>
              <h2>Admin Users ({filteredAdmins.length})</h2>
            </div>

            <div className="admin-usr-table-controls">
              <div className="admin-usr-search">
                <Search size={14} aria-hidden="true" />
                <input
                  type="search"
                  placeholder="Search users by name or email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search admin users"
                />
              </div>

              <select
                className="admin-usr-status-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter by status"
              >
                <option value="all">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          {filteredAdmins.length === 0 ? (
            <div className="admin-usr-empty">No matching admin users found.</div>
          ) : (
            <div className="admin-usr-table-scroll">
              <table className="admin-usr-table">
                <thead>
                  <tr>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>Created On</th>
                    <th style={{ width: 64 }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAdmins.map((u) => (
                    <tr key={u.id}>
                      <td>
                        <div className="admin-usr-name-cell">
                          <span className="admin-usr-avatar">{getInitial(u.username)}</span>
                          <strong>{u.username}</strong>
                        </div>
                      </td>
                      <td>{u.email}</td>
                      <td>
                        <span
                          className={`admin-usr-status-pill ${
                            u.isActive ? "is-active" : "is-inactive"
                          }`}
                        >
                          <i aria-hidden="true" />
                          <span>{u.status}</span>
                        </span>
                      </td>
                      <td>{formatDate(u.createdDate)}</td>
                      <td>
                        <div className="admin-usr-menu-wrap">
                          <button
                            type="button"
                            className="admin-usr-icon-btn"
                            onClick={() =>
                              setOpenMenuId((prev) => (prev === u.id ? null : u.id))
                            }
                            aria-label={`Actions for ${u.username}`}
                          >
                            <MoreHorizontal size={15} />
                          </button>

                          {openMenuId === u.id ? (
                            <div className="admin-usr-dropdown-menu">
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  setEditTarget(u);
                                  setEditForm({ username: u.username, email: u.email });
                                }}
                              >
                                <Edit3 size={13} />
                                <span>Edit User</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  setResetTarget(u);
                                  setResetPasswordVal("");
                                }}
                              >
                                <KeyRound size={13} />
                                <span>Reset Password</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  handleToggleStatus(u);
                                }}
                              >
                                <PauseCircle size={13} />
                                <span>{u.isActive ? "Deactivate" : "Activate"}</span>
                              </button>
                              <button
                                type="button"
                                className="is-danger"
                                disabled={String(u.role || "").toLowerCase() === "superadmin"}
                                title={
                                  String(u.role || "").toLowerCase() === "superadmin"
                                    ? "SuperAdmin accounts cannot be deleted"
                                    : undefined
                                }
                                onClick={() => {
                                  setOpenMenuId(null);
                                  setDeleteModalError("");
                                  setDeleteTarget(u);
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
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      {/* Edit User Modal */}
      {editTarget ? (
        <div
          className="admin-usr-modal-backdrop"
          role="presentation"
          onClick={() => {
            if (!actionBusy) {
              setEditTarget(null);
              setEditModalError("");
            }
          }}
        >
          <div
            ref={editModalRef}
            className="admin-usr-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-usr-edit-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-usr-modal-head">
              <h3 id="admin-usr-edit-title">Edit Admin User</h3>
              <button
                type="button"
                className="admin-usr-icon-btn"
                onClick={() => {
                  setEditTarget(null);
                  setEditModalError("");
                }}
                aria-label="Close modal"
              >
                <X size={15} />
              </button>
            </div>
            <form className="admin-usr-modal-body" onSubmit={handleEditSubmit} noValidate>
              {editModalError ? (
                <div className="admin-usr-modal-error" role="alert">
                  {editModalError}
                </div>
              ) : null}
              <label className="admin-usr-field">
                <span>Username *</span>
                <div className="admin-usr-input-wrap">
                  <input
                    type="text"
                    value={editForm.username}
                    onChange={(e) => {
                      setEditForm((p) => ({ ...p, username: e.target.value }));
                      if (editModalError) setEditModalError("");
                    }}
                    required
                  />
                </div>
              </label>
              <label className="admin-usr-field">
                <span>Email *</span>
                <div className="admin-usr-input-wrap">
                  <input
                    type="email"
                    value={editForm.email}
                    onChange={(e) => {
                      setEditForm((p) => ({ ...p, email: normalizeEmailInput(e.target.value) }));
                      if (editModalError) setEditModalError("");
                    }}
                    required
                  />
                </div>
              </label>
              <div className="admin-usr-modal-footer">
                <button
                  type="button"
                  className="admin-usr-btn-outline"
                  onClick={() => {
                    setEditTarget(null);
                    setEditModalError("");
                  }}
                >
                  Cancel
                </button>
                <button type="submit" className="admin-usr-btn-primary" disabled={actionBusy}>
                  {actionBusy ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      {/* Reset Password Modal */}
      {resetTarget ? (
        <div
          className="admin-usr-modal-backdrop"
          role="presentation"
          onClick={() => {
            if (!actionBusy) {
              setResetTarget(null);
              setResetModalError("");
            }
          }}
        >
          <div
            ref={resetModalRef}
            className="admin-usr-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-usr-reset-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-usr-modal-head">
              <h3 id="admin-usr-reset-title">Reset Password — {resetTarget.username}</h3>
              <button
                type="button"
                className="admin-usr-icon-btn"
                onClick={() => {
                  setResetTarget(null);
                  setResetModalError("");
                }}
                aria-label="Close modal"
              >
                <X size={15} />
              </button>
            </div>
            <form className="admin-usr-modal-body" onSubmit={handleResetPasswordSubmit} noValidate>
              {resetModalError ? (
                <div className="admin-usr-modal-error" role="alert">
                  {resetModalError}
                </div>
              ) : null}
              <label className="admin-usr-field">
                <span>New Password *</span>
                <div className="admin-usr-input-wrap">
                  <input
                    type="password"
                    placeholder="Minimum 8 characters"
                    value={resetPasswordVal}
                    onChange={(e) => {
                      setResetPasswordVal(e.target.value);
                      if (resetModalError) setResetModalError("");
                    }}
                    required
                  />
                </div>
              </label>
              <div className="admin-usr-modal-footer">
                <button
                  type="button"
                  className="admin-usr-btn-outline"
                  onClick={() => {
                    setResetTarget(null);
                    setResetModalError("");
                  }}
                >
                  Cancel
                </button>
                <button type="submit" className="admin-usr-btn-primary" disabled={actionBusy}>
                  {actionBusy ? "Updating..." : "Reset Password"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      {/* Delete Confirmation Modal */}
      {deleteTarget ? (
        <div
          className="admin-usr-modal-backdrop"
          role="presentation"
          onClick={() => {
            if (!actionBusy) {
              setDeleteTarget(null);
              setDeleteModalError("");
            }
          }}
        >
          <div
            ref={deleteModalRef}
            className="admin-usr-modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="usr-delete-modal-title"
            aria-describedby="usr-delete-modal-desc"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-usr-modal-head">
              <h3 id="usr-delete-modal-title">Delete Admin User</h3>
              <button
                type="button"
                className="admin-usr-icon-btn"
                onClick={() => {
                  setDeleteTarget(null);
                  setDeleteModalError("");
                }}
                aria-label="Close modal"
                disabled={actionBusy}
              >
                <X size={15} />
              </button>
            </div>
            <div className="admin-usr-modal-body">
              {deleteModalError ? (
                <div className="admin-usr-modal-error" role="alert">
                  {deleteModalError}
                </div>
              ) : null}
              <p id="usr-delete-modal-desc" style={{ margin: 0, fontSize: 13, color: "#475569" }}>
                Are you sure you want to delete <strong>{deleteTarget.username}</strong> (
                {deleteTarget.email})?
              </p>
              <div className="admin-usr-modal-footer">
                <button
                  ref={deleteCancelRef}
                  type="button"
                  className="admin-usr-btn-outline"
                  onClick={() => {
                    setDeleteTarget(null);
                    setDeleteModalError("");
                  }}
                  disabled={actionBusy}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="admin-usr-btn-danger"
                  onClick={handleDeleteConfirm}
                  disabled={actionBusy}
                >
                  {actionBusy ? "Deleting..." : "Delete User"}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default AdminUsers;
