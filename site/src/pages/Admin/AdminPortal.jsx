import React, { useState, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  FiCalendar,
  FiPlus,
  FiEdit,
  FiTrash2,
  FiCheckCircle,
  FiEye,
  FiDownload,
  FiSearch,
  FiUsers,
  FiShield,
  FiAlertCircle,
  FiClock,
  FiLogOut,
} from "react-icons/fi";
import { useAuth } from "../../context/useAuth";
import eventService, { EVENT_CATEGORIES } from "../../services/eventService";
import "./AdminPortal.css";

const BLANK_EVENT_FORM = {
  title: "",
  description: "",
  fullDescription: "",
  banner: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80",
  category: "Technical Workshops",
  startDate: new Date().toISOString().split("T")[0],
  endDate: new Date().toISOString().split("T")[0],
  startTime: "10:00 AM IST",
  endTime: "01:00 PM IST",
  registrationDeadline: new Date().toISOString().split("T")[0],
  mode: "Online",
  venue: "CraffixWeb Virtual Studio",
  eligibility: "Students & Interns",
  capacity: 100,
  objectivesText: "Master modern production architecture\nHands-on live code walkthrough\nQ&A and portfolio feedback",
  instructionsText: "Pre-install Node.js and code editor\nStable internet connection required",
  publicationStatus: "published",
  status: "upcoming",
};

function AdminPortal() {
  const { currentUser, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [activeTab, setActiveTab] = useState("events"); // "events" | "registrations"
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Modal State for Create/Edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEventId, setEditingEventId] = useState(null);
  const [formData, setFormData] = useState(BLANK_EVENT_FORM);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    if (!isAuthenticated || !currentUser) {
      navigate("/login?redirect=/admin");
      return;
    }

    // Role check: Only administrators
    if (currentUser.role !== "admin") {
      navigate("/portal");
      return;
    }

    refreshData();
  }, [currentUser, isAuthenticated, navigate]);

  const refreshData = () => {
    setEvents(eventService.getAllEvents());
    setRegistrations(eventService.getRegistrations());
  };

  const handleOpenCreateModal = () => {
    setEditingEventId(null);
    setFormData(BLANK_EVENT_FORM);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (event) => {
    setEditingEventId(event.eventId);
    setFormData({
      ...event,
      objectivesText: (event.objectives || []).join("\n"),
      instructionsText: (event.instructions || []).join("\n"),
    });
    setIsModalOpen(true);
  };

  const handleSaveEvent = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.startDate) {
      alert("Please fill in the required fields: Title and Start Date.");
      return;
    }

    const payload = {
      ...formData,
      capacity: Number(formData.capacity) || 100,
      objectives: formData.objectivesText
        ? formData.objectivesText.split("\n").map((s) => s.trim()).filter(Boolean)
        : [],
      instructions: formData.instructionsText
        ? formData.instructionsText.split("\n").map((s) => s.trim()).filter(Boolean)
        : [],
    };

    if (editingEventId) {
      eventService.updateEvent(editingEventId, payload);
      setNotification({
        type: "success",
        message: `Event "${formData.title}" updated successfully.`,
      });
    } else {
      eventService.createEvent(payload);
      setNotification({
        type: "success",
        message: `New event "${formData.title}" created successfully.`,
      });
    }

    setIsModalOpen(false);
    refreshData();
  };

  const handleTogglePublish = (event) => {
    const newStatus = event.publicationStatus === "published" ? "draft" : "published";
    eventService.updateEvent(event.eventId, { publicationStatus: newStatus });
    refreshData();
    setNotification({
      type: "success",
      message: `Event publication status changed to "${newStatus}".`,
    });
  };

  const handleToggleCancelEvent = (event) => {
    const newStatus = event.status === "cancelled" ? "upcoming" : "cancelled";
    eventService.updateEvent(event.eventId, { status: newStatus });
    refreshData();
    setNotification({
      type: "success",
      message: `Event status updated to "${newStatus}".`,
    });
  };

  const handleDeleteEvent = (event) => {
    if (window.confirm(`Are you sure you want to delete event "${event.title}"?`)) {
      const res = eventService.deleteEvent(event.eventId);
      if (res.success) {
        refreshData();
        setNotification({
          type: "success",
          message: `Event "${event.title}" deleted.`,
        });
      } else {
        setNotification({
          type: "error",
          message: res.error,
        });
      }
    }
  };

  const handleUpdateRegistrationStatus = (regId, newStatus) => {
    eventService.updateRegistrationStatus(regId, newStatus);
    refreshData();
  };

  const handleExportCSV = () => {
    if (registrations.length === 0) {
      alert("No registration records available to export.");
      return;
    }

    const headers = [
      "Registration ID",
      "Participant Name",
      "Participant Email",
      "Mobile Number",
      "Role / Type",
      "College / Organization",
      "Course / Department",
      "Year of Study",
      "Event Title",
      "Event Date",
      "Event Mode",
      "Registration Date",
      "Status",
    ];

    const rows = registrations.map((r) => [
      `"${r.registrationId || ""}"`,
      `"${r.participantName || ""}"`,
      `"${r.participantEmail || ""}"`,
      `"${r.participantMobile || ""}"`,
      `"${r.participantRole || ""}"`,
      `"${(r.college || "").replace(/"/g, '""')}"`,
      `"${(r.department || "").replace(/"/g, '""')}"`,
      `"${r.yearOfStudy || ""}"`,
      `"${(r.eventTitle || "").replace(/"/g, '""')}"`,
      `"${r.eventDate || ""}"`,
      `"${r.eventMode || ""}"`,
      `"${r.registrationDate || ""}"`,
      `"${r.participationStatus || ""}"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `craffixweb_event_registrations_${new Date().toISOString().split("T")[0]}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filtered registrations
  const filteredRegistrations = useMemo(() => {
    return registrations.filter((r) => {
      const matchSearch =
        (r.participantName || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        (r.participantEmail || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        (r.eventTitle || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        (r.participantId || "").toLowerCase().includes(searchQuery.toLowerCase());

      const matchStatus =
        statusFilter === "all" || r.participationStatus === statusFilter;

      return matchSearch && matchStatus;
    });
  }, [registrations, searchQuery, statusFilter]);

  if (!currentUser || currentUser.role !== "admin") return null;

  return (
    <>
      <Helmet>
        <title>Admin Event Operations | CraffixWeb Technologies</title>
      </Helmet>

      <div className="admin-page-wrapper">
        <div className="admin-container">
          {/* Top Admin Header */}
          <div className="admin-header-card">
            <div className="admin-header-left">
              <div className="admin-shield-icon">
                <FiShield />
              </div>
              <div>
                <div className="admin-badge-row">
                  <span className="admin-top-badge">ADMINISTRATION CONSOLE</span>
                  <span className="admin-role-pill">Administrator Mode</span>
                </div>
                <h1 className="admin-title">Event Operations & Management</h1>
                <p className="admin-subtext">
                  Manage workshops, verify student & intern participation, and export attendance records.
                </p>
              </div>
            </div>

            <div className="admin-header-actions">
              <button
                type="button"
                className="admin-create-event-btn"
                onClick={handleOpenCreateModal}
              >
                <FiPlus /> Create New Event
              </button>
              <button type="button" className="admin-logout-btn" onClick={logout}>
                <FiLogOut /> Sign Out
              </button>
            </div>
          </div>

          {/* Toast Notification */}
          {notification && (
            <div className={`admin-notification-bar ${notification.type}`}>
              {notification.type === "success" ? <FiCheckCircle /> : <FiAlertCircle />}
              <span>{notification.message}</span>
              <button
                type="button"
                className="close-notice-btn"
                onClick={() => setNotification(null)}
              >
                &times;
              </button>
            </div>
          )}

          {/* Navigation Tabs */}
          <div className="admin-tabs-row">
            <div className="admin-tabs-list">
              <button
                type="button"
                className={`admin-nav-tab ${activeTab === "events" ? "active" : ""}`}
                onClick={() => setActiveTab("events")}
              >
                <FiCalendar /> Event Management ({events.length})
              </button>
              <button
                type="button"
                className={`admin-nav-tab ${activeTab === "registrations" ? "active" : ""}`}
                onClick={() => setActiveTab("registrations")}
              >
                <FiUsers /> Participant Registrations ({registrations.length})
              </button>
            </div>

            {activeTab === "registrations" && (
              <button
                type="button"
                className="export-csv-btn"
                onClick={handleExportCSV}
              >
                <FiDownload /> Export CSV Report
              </button>
            )}
          </div>

          {/* TAB 1: EVENT MANAGEMENT */}
          {activeTab === "events" && (
            <div className="admin-events-table-card">
              <div className="table-responsive">
                <table className="admin-data-table">
                  <thead>
                    <tr>
                      <th>Event Title</th>
                      <th>Category</th>
                      <th>Date & Mode</th>
                      <th>Registrations</th>
                      <th>Pub Status</th>
                      <th>Event State</th>
                      <th className="actions-header">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {events.map((evt) => (
                      <tr key={evt.eventId}>
                        <td className="event-title-cell">
                          <strong>{evt.title}</strong>
                          <small className="mono">{evt.eventId}</small>
                        </td>
                        <td>
                          <span className="cell-cat-tag">{evt.category}</span>
                        </td>
                        <td>
                          <div>{evt.startDate}</div>
                          <small className="text-muted">{evt.mode}</small>
                        </td>
                        <td>
                          <strong>{evt.registeredCount || 0}</strong>
                          <span className="text-muted"> / {evt.capacity}</span>
                        </td>
                        <td>
                          <span
                            className={`status-pill ${evt.publicationStatus}`}
                            onClick={() => handleTogglePublish(evt)}
                            title="Click to toggle publication"
                          >
                            {evt.publicationStatus}
                          </span>
                        </td>
                        <td>
                          <span className={`status-pill ${evt.status}`}>
                            {evt.status}
                          </span>
                        </td>
                        <td className="actions-cell">
                          <Link
                            to={`/events/${evt.eventId}`}
                            className="table-action-btn view"
                            title="View Public Page"
                          >
                            <FiEye />
                          </Link>
                          <button
                            type="button"
                            className="table-action-btn edit"
                            onClick={() => handleOpenEditModal(evt)}
                            title="Edit Event"
                          >
                            <FiEdit />
                          </button>
                          <button
                            type="button"
                            className="table-action-btn cancel"
                            onClick={() => handleToggleCancelEvent(evt)}
                            title={evt.status === "cancelled" ? "Restore Event" : "Cancel Event"}
                          >
                            <FiClock />
                          </button>
                          <button
                            type="button"
                            className="table-action-btn delete"
                            onClick={() => handleDeleteEvent(evt)}
                            title="Delete Event"
                          >
                            <FiTrash2 />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: PARTICIPANT REGISTRATIONS */}
          {activeTab === "registrations" && (
            <div className="admin-registrations-section">
              {/* Search & Filter Bar */}
              <div className="table-controls-bar">
                <div className="search-input-wrap">
                  <FiSearch className="control-ico" />
                  <input
                    type="text"
                    placeholder="Search by participant name, email, ID or event..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                <div className="status-filter-wrap">
                  <label>Filter Status:</label>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    <option value="all">All Statuses</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Registered">Registered</option>
                    <option value="Attended">Attended</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              {/* Table */}
              <div className="admin-events-table-card">
                <div className="table-responsive">
                  <table className="admin-data-table">
                    <thead>
                      <tr>
                        <th>Participant</th>
                        <th>Role</th>
                        <th>Event Name</th>
                        <th>Registered On</th>
                        <th>Status</th>
                        <th className="actions-header">Update Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredRegistrations.length === 0 ? (
                        <tr>
                          <td colSpan="6" className="text-center py-6 text-muted">
                            No registration records matching query.
                          </td>
                        </tr>
                      ) : (
                        filteredRegistrations.map((reg) => (
                          <tr key={reg.registrationId}>
                            <td>
                              <strong>{reg.participantName}</strong>
                              <div className="text-muted text-xs">
                                {reg.participantEmail}
                                {reg.participantMobile ? ` • ${reg.participantMobile}` : ""}
                              </div>
                              {reg.college && (
                                <div className="text-muted text-xs" style={{ color: "#38bdf8" }}>
                                  {reg.college}
                                  {reg.department ? ` (${reg.department})` : ""}
                                  {reg.yearOfStudy ? ` • Yr: ${reg.yearOfStudy}` : ""}
                                </div>
                              )}
                              <small className="mono text-muted">{reg.registrationId || reg.participantId}</small>
                            </td>
                            <td>
                              <span className={`role-badge ${reg.participantRole}`}>
                                {reg.participantRole}
                              </span>
                            </td>
                            <td>
                              <strong>{reg.eventTitle}</strong>
                              <div className="text-muted text-xs">
                                {reg.eventDate} ({reg.eventMode})
                              </div>
                            </td>
                            <td>
                              <span className="text-xs">{reg.registrationDate}</span>
                            </td>
                            <td>
                              <span
                                className={`participation-status-tag ${reg.participationStatus.toLowerCase()}`}
                              >
                                {reg.participationStatus}
                              </span>
                            </td>
                            <td className="actions-cell">
                              <select
                                value={reg.participationStatus}
                                onChange={(e) =>
                                  handleUpdateRegistrationStatus(
                                    reg.registrationId,
                                    e.target.value
                                  )
                                }
                                className="status-dropdown"
                              >
                                <option value="Confirmed">Confirmed</option>
                                <option value="Registered">Registered</option>
                                <option value="Attended">Attended</option>
                                <option value="Completed">Completed</option>
                                <option value="Cancelled">Cancelled</option>
                              </select>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* CREATE / EDIT MODAL */}
      {isModalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-card">
            <div className="modal-header">
              <h2>{editingEventId ? "Edit Event" : "Create New Event"}</h2>
              <button
                type="button"
                className="close-modal-btn"
                onClick={() => setIsModalOpen(false)}
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSaveEvent} className="modal-form">
              <div className="form-grid-2">
                <div className="form-field full">
                  <label>Event Title *</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Applied Generative AI Masterclass"
                  />
                </div>

                <div className="form-field">
                  <label>Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    {EVENT_CATEGORIES.filter((c) => c !== "All Categories").map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label>Event Mode *</label>
                  <select
                    value={formData.mode}
                    onChange={(e) => setFormData({ ...formData, mode: e.target.value })}
                  >
                    <option value="Online">Online</option>
                    <option value="Offline">Offline</option>
                  </select>
                </div>

                <div className="form-field full">
                  <label>Short Description (For Cards) *</label>
                  <textarea
                    rows="2"
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Brief 1-2 sentence overview"
                  />
                </div>

                <div className="form-field full">
                  <label>Full Description (For Detail Page) *</label>
                  <textarea
                    rows="4"
                    required
                    value={formData.fullDescription}
                    onChange={(e) =>
                      setFormData({ ...formData, fullDescription: e.target.value })
                    }
                    placeholder="Detailed multi-paragraph breakdown"
                  />
                </div>

                <div className="form-field">
                  <label>Start Date *</label>
                  <input
                    type="date"
                    required
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  />
                </div>

                <div className="form-field">
                  <label>End Date</label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  />
                </div>

                <div className="form-field">
                  <label>Start Time</label>
                  <input
                    type="text"
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                    placeholder="e.g. 10:00 AM IST"
                  />
                </div>

                <div className="form-field">
                  <label>End Time</label>
                  <input
                    type="text"
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                    placeholder="e.g. 01:00 PM IST"
                  />
                </div>

                <div className="form-field">
                  <label>Registration Deadline</label>
                  <input
                    type="date"
                    value={formData.registrationDeadline}
                    onChange={(e) =>
                      setFormData({ ...formData, registrationDeadline: e.target.value })
                    }
                  />
                </div>

                <div className="form-field">
                  <label>Max Participant Capacity</label>
                  <input
                    type="number"
                    value={formData.capacity}
                    onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                  />
                </div>

                <div className="form-field full">
                  <label>Venue / Virtual Meeting Information *</label>
                  <input
                    type="text"
                    required
                    value={formData.venue}
                    onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                    placeholder="e.g. CraffixWeb Live Studio (Google Meet)"
                  />
                </div>

                <div className="form-field full">
                  <label>Eligibility</label>
                  <input
                    type="text"
                    value={formData.eligibility}
                    onChange={(e) => setFormData({ ...formData, eligibility: e.target.value })}
                    placeholder="e.g. Enrolled Students & Active Interns"
                  />
                </div>

                <div className="form-field full">
                  <label>Event Banner Image URL</label>
                  <input
                    type="url"
                    value={formData.banner}
                    onChange={(e) => setFormData({ ...formData, banner: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>

                <div className="form-field full">
                  <label>Event Objectives (One per line)</label>
                  <textarea
                    rows="3"
                    value={formData.objectivesText}
                    onChange={(e) =>
                      setFormData({ ...formData, objectivesText: e.target.value })
                    }
                    placeholder="Objective 1&#10;Objective 2&#10;Objective 3"
                  />
                </div>

                <div className="form-field full">
                  <label>Participation Instructions (One per line)</label>
                  <textarea
                    rows="2"
                    value={formData.instructionsText}
                    onChange={(e) =>
                      setFormData({ ...formData, instructionsText: e.target.value })
                    }
                    placeholder="Instruction 1&#10;Instruction 2"
                  />
                </div>

                <div className="form-field">
                  <label>Publication Status</label>
                  <select
                    value={formData.publicationStatus}
                    onChange={(e) =>
                      setFormData({ ...formData, publicationStatus: e.target.value })
                    }
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft (Unlisted)</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Event Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  >
                    <option value="upcoming">Upcoming</option>
                    <option value="ongoing">Ongoing</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              <div className="modal-actions-bar">
                <button
                  type="button"
                  className="modal-cancel-btn"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="modal-save-btn">
                  {editingEventId ? "Save Event Changes" : "Create & Publish Event"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default AdminPortal;
