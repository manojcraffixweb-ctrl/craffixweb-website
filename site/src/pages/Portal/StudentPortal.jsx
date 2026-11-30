import React, { useState, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  FiCalendar,
  FiClock,
  FiUser,
  FiCheckCircle,
  FiClock as FiPending,
  FiXCircle,
  FiAlertCircle,
  FiLogOut,
  FiArrowRight,
  FiCompass,
} from "react-icons/fi";
import { useAuth } from "../../context/useAuth";
import eventService from "../../services/eventService";
import "./StudentPortal.css";

function StudentPortal() {
  const { currentUser, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const [registrations, setRegistrations] = useState([]);
  const [activeTab, setActiveTab] = useState("all");
  const [actionNotice, setActionNotice] = useState(null);

  useEffect(() => {
    if (!isAuthenticated || !currentUser) {
      navigate("/login?redirect=/portal");
      return;
    }

    // Admins get redirected to admin portal
    if (currentUser.role === "admin") {
      navigate("/admin");
      return;
    }

    // Load only this participant's registrations for strict data privacy
    const userRegs = eventService.getUserRegistrations(currentUser.id);
    setRegistrations(userRegs);
  }, [currentUser, isAuthenticated, navigate]);

  const handleCancelRegistration = (registrationId, eventTitle) => {
    if (window.confirm(`Are you sure you want to cancel your registration for "${eventTitle}"?`)) {
      const result = eventService.cancelRegistration(registrationId, currentUser.id);
      if (result.success) {
        // Refresh
        const updated = eventService.getUserRegistrations(currentUser.id);
        setRegistrations(updated);
        setActionNotice({
          type: "success",
          message: `Your registration for "${eventTitle}" has been cancelled.`,
        });
      } else {
        setActionNotice({
          type: "error",
          message: result.error || "Failed to cancel registration.",
        });
      }
    }
  };

  const filteredRegistrations = useMemo(() => {
    if (activeTab === "all") return registrations;
    if (activeTab === "upcoming") {
      return registrations.filter(
        (r) =>
          (r.participationStatus === "Confirmed" || r.participationStatus === "Registered")
      );
    }
    if (activeTab === "completed") {
      return registrations.filter(
        (r) =>
          r.participationStatus === "Completed" || r.participationStatus === "Attended"
      );
    }
    if (activeTab === "cancelled") {
      return registrations.filter((r) => r.participationStatus === "Cancelled");
    }
    return registrations;
  }, [registrations, activeTab]);

  const getStatusBadge = (status) => {
    switch (status) {
      case "Confirmed":
        return (
          <span className="portal-status-badge confirmed">
            <FiCheckCircle /> Confirmed
          </span>
        );
      case "Registered":
        return (
          <span className="portal-status-badge registered">
            <FiPending /> Registered
          </span>
        );
      case "Attended":
        return (
          <span className="portal-status-badge attended">
            <FiCheckCircle /> Attended
          </span>
        );
      case "Completed":
        return (
          <span className="portal-status-badge completed">
            <FiCheckCircle /> Completed
          </span>
        );
      case "Cancelled":
        return (
          <span className="portal-status-badge cancelled">
            <FiXCircle /> Cancelled
          </span>
        );
      default:
        return <span className="portal-status-badge">{status}</span>;
    }
  };

  if (!currentUser) return null;

  return (
    <>
      <Helmet>
        <title>Student & Intern Portal | CraffixWeb Technologies</title>
      </Helmet>

      <div className="portal-page-wrapper">
        <div className="portal-container">
          {/* Top Profile Header */}
          <div className="portal-profile-card">
            <div className="profile-left">
              <div className="profile-avatar">{currentUser.avatar || "ST"}</div>
              <div className="profile-details">
                <div className="profile-name-row">
                  <h1 className="profile-name">{currentUser.name}</h1>
                  <span className={`profile-role-tag ${currentUser.role}`}>
                    {currentUser.role === "intern" ? "Engineering Intern" : "Student Participant"}
                  </span>
                </div>
                <p className="profile-subtext">
                  ID: <span className="mono">{currentUser.id}</span> &bull; {currentUser.email}
                </p>
                {currentUser.institution && (
                  <p className="profile-institution">{currentUser.institution}</p>
                )}
                {currentUser.department && (
                  <p className="profile-institution">{currentUser.department}</p>
                )}
              </div>
            </div>

            <div className="profile-actions">
              <Link to="/events" className="portal-explore-btn">
                <FiCompass /> Browse Events
              </Link>
              <button type="button" className="portal-logout-btn" onClick={logout}>
                <FiLogOut /> Sign Out
              </button>
            </div>
          </div>

          {/* Action Notification */}
          {actionNotice && (
            <div className={`portal-alert-box ${actionNotice.type}`}>
              {actionNotice.type === "success" ? <FiCheckCircle /> : <FiAlertCircle />}
              <span>{actionNotice.message}</span>
              <button
                type="button"
                className="close-alert-btn"
                onClick={() => setActionNotice(null)}
              >
                &times;
              </button>
            </div>
          )}

          {/* My Events Section */}
          <div className="portal-main-section">
            <div className="section-header-bar">
              <div>
                <h2 className="portal-section-title">My Events & Participation</h2>
                <p className="portal-section-desc">
                  Track your registrations, event passes, attendance records, and learning milestones.
                </p>
              </div>

              {/* Tabs */}
              <div className="portal-tabs">
                <button
                  type="button"
                  className={`portal-tab ${activeTab === "all" ? "active" : ""}`}
                  onClick={() => setActiveTab("all")}
                >
                  All ({registrations.length})
                </button>
                <button
                  type="button"
                  className={`portal-tab ${activeTab === "upcoming" ? "active" : ""}`}
                  onClick={() => setActiveTab("upcoming")}
                >
                  Upcoming / Confirmed
                </button>
                <button
                  type="button"
                  className={`portal-tab ${activeTab === "completed" ? "active" : ""}`}
                  onClick={() => setActiveTab("completed")}
                >
                  Completed
                </button>
                <button
                  type="button"
                  className={`portal-tab ${activeTab === "cancelled" ? "active" : ""}`}
                  onClick={() => setActiveTab("cancelled")}
                >
                  Cancelled
                </button>
              </div>
            </div>

            {/* Registrations List */}
            {filteredRegistrations.length === 0 ? (
              <div className="portal-empty-card">
                <FiCalendar className="empty-ico" />
                <h3>No event records found</h3>
                <p>You have not registered for any events under this category yet.</p>
                <Link to="/events" className="empty-link-btn">
                  Explore Upcoming CraffixWeb Events
                </Link>
              </div>
            ) : (
              <div className="portal-registrations-grid">
                {filteredRegistrations.map((reg) => (
                  <motion.div
                    key={reg.registrationId}
                    className="portal-registration-card"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="reg-card-media">
                      <img src={reg.eventBanner} alt={reg.eventTitle} />
                      <div className="reg-mode-tag">{reg.eventMode}</div>
                    </div>

                    <div className="reg-card-content">
                      <div className="reg-card-status-row">
                        {getStatusBadge(reg.participationStatus)}
                        <span className="reg-id-pill">Pass: {reg.registrationId}</span>
                      </div>

                      <h3 className="reg-event-title">{reg.eventTitle}</h3>

                      <div className="reg-meta-list">
                        <div className="reg-meta-row">
                          <FiCalendar className="reg-ico" />
                          <span>Event Date: {reg.eventDate}</span>
                        </div>
                        <div className="reg-meta-row">
                          <FiClock className="reg-ico" />
                          <span>Event Time: {reg.eventTime}</span>
                        </div>
                        <div className="reg-meta-row">
                          <FiUser className="reg-ico" />
                          <span>Registered On: {reg.registrationDate}</span>
                        </div>
                      </div>

                      <div className="reg-card-actions">
                        <Link to={`/events/${reg.eventId}`} className="reg-details-link">
                          <span>View Event Details</span>
                          <FiArrowRight />
                        </Link>

                        {reg.participationStatus !== "Cancelled" &&
                          reg.participationStatus !== "Completed" && (
                            <button
                              type="button"
                              className="cancel-reg-btn"
                              onClick={() =>
                                handleCancelRegistration(reg.registrationId, reg.eventTitle)
                              }
                            >
                              Cancel Pass
                            </button>
                          )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default StudentPortal;
