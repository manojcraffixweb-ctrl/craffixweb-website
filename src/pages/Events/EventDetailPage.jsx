import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  FiCalendar,
  FiClock,
  FiMapPin,
  FiUsers,
  FiCheckCircle,
  FiAlertCircle,
  FiArrowLeft,
  FiShield,
  FiFileText,
  FiCheck,
} from "react-icons/fi";
import { getRegistrationUrl } from "../../config/innovathon";
import eventService from "../../services/eventService";
import PublicRegistrationModal from "../../components/Events/PublicRegistrationModal";
import EventRegistrationForm from "../../components/Events/EventRegistrationForm";
import InnovathonLandingPage from "./InnovathonLandingPage";
import "./EventDetailPage.css";

function EventDetailPage() {
  const { eventId } = useParams();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [completedPass, setCompletedPass] = useState(null);

  useEffect(() => {
    const loadedEvent = eventService.getEventById(eventId);
    setEvent(loadedEvent);
    setLoading(false);
  }, [eventId]);

  if (loading) {
    return (
      <div className="event-detail-loading">
        <div className="loading-spinner"></div>
        <p>Loading event details...</p>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="event-not-found-container">
        <h2>Event Not Found</h2>
        <p>The event you are looking for does not exist or may have been unlisted.</p>
        <Link to="/events" className="back-to-events-btn">
          <FiArrowLeft /> Return to Events Catalog
        </Link>
      </div>
    );
  }

  const isCompleted = event.status === "completed";
  const isCapacityFull = event.capacity && event.registeredCount >= event.capacity;
  const isDeadlinePassed =
    event.registrationDeadline &&
    new Date() > new Date(event.registrationDeadline + "T23:59:59");
  const spotsRemaining = Math.max(0, (event.capacity || 0) - (event.registeredCount || 0));

  const handleOpenRegistration = () => {
    const externalUrl = getRegistrationUrl(event);
    if (externalUrl) {
      window.location.href = externalUrl;
      return;
    }
    const regEl = document.getElementById("event-registration-section");
    if (regEl) {
      regEl.scrollIntoView({ behavior: "smooth", block: "start" });
      const firstInput = document.getElementById("studentName");
      if (firstInput) {
        setTimeout(() => firstInput.focus({ preventScroll: true }), 450);
      }
      return;
    }
    setIsModalOpen(true);
  };

  const handleRegistrationSuccess = (reg) => {
    setCompletedPass(reg);
    // Refresh event data to reflect registered count
    const updated = eventService.getEventById(eventId);
    if (updated) setEvent(updated);
  };

  if (event.eventId === "innovathon-2026") {
    return (
      <InnovathonLandingPage
        event={event}
        onRegistrationSuccess={handleRegistrationSuccess}
      />
    );
  }

  return (
    <>
      <Helmet>
        <title>{`${event.title} | CraffixWeb Events`}</title>
        <meta name="description" content={event.description} />
      </Helmet>

      <div className="event-detail-page">
        {/* Breadcrumb Navigation */}
        <div className="detail-breadcrumb-bar">
          <div className="detail-container">
            <Link to="/events" className="breadcrumb-link">
              <FiArrowLeft /> Back to Events
            </Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-category">{event.category}</span>
          </div>
        </div>

        {/* Hero Banner Section */}
        <div className="event-detail-hero">
          <div className="detail-container">
            <div className="hero-banner-frame">
              <img src={event.banner} alt={event.title} className="detail-banner-image" />
              <div className="hero-banner-overlay">
                <div className="banner-badges-row">
                  <span className="badge category-badge">{event.category}</span>
                  <span className={`badge mode-badge ${(event.mode || "offline").toLowerCase()}`}>
                    {event.mode}
                  </span>
                  {isCompleted && <span className="badge completed-badge">Completed</span>}
                </div>
                <h1 className="detail-hero-title">{event.title}</h1>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Layout */}
        <div className="detail-container detail-main-layout">
          {/* Left Column: Full Information */}
          <div className="detail-content-left">
            {/* Overview & Description */}
            <section className="detail-section">
              <h2 className="section-title">Event Overview</h2>
              <p className="detail-lead-desc">{event.description}</p>
              <div className="detail-full-text">
                <p>{event.fullDescription}</p>
              </div>
            </section>

            {/* Objectives */}
            {event.objectives && event.objectives.length > 0 && (
              <section className="detail-section">
                <h2 className="section-title">Key Objectives & Takeaways</h2>
                <div className="objectives-list">
                  {event.objectives.map((obj, i) => (
                    <div key={i} className="objective-item">
                      <div className="check-icon-wrap">
                        <FiCheck />
                      </div>
                      <p>{obj}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Instructions */}
            {event.instructions && event.instructions.length > 0 && (
              <section className="detail-section">
                <h2 className="section-title">Participation Instructions</h2>
                <div className="instructions-card">
                  <div className="instructions-header">
                    <FiFileText className="inst-ico" />
                    <span>Before You Join:</span>
                  </div>
                  <ul>
                    {event.instructions.map((inst, i) => (
                      <li key={i}>{inst}</li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {/* Structured Registration Form */}
            <EventRegistrationForm
              event={event}
              onRegistrationSuccess={handleRegistrationSuccess}
            />
          </div>

          {/* Right Column: Key Details & Registration Card */}
          <div className="detail-sidebar-right">
            <div className="registration-sidebar-card">
              <div className="sidebar-card-top">
                <span className="sidebar-label">OFFICIAL PASS</span>
                <h3 className="sidebar-event-name">{event.title}</h3>
              </div>

              {/* Detail Items */}
              <div className="sidebar-meta-list">
                <div className="sidebar-meta-row">
                  <FiCalendar className="side-ico" />
                  <div>
                    <span className="side-label">Date</span>
                    <span className="side-val">
                      {event.startDate}
                      {event.endDate && event.endDate !== event.startDate
                        ? ` to ${event.endDate}`
                        : ""}
                    </span>
                  </div>
                </div>

                <div className="sidebar-meta-row">
                  <FiClock className="side-ico" />
                  <div>
                    <span className="side-label">Time & Duration</span>
                    <span className="side-val">
                      {event.startTime} - {event.endTime}
                    </span>
                  </div>
                </div>

                <div className="sidebar-meta-row">
                  <FiMapPin className="side-ico" />
                  <div>
                    <span className="side-label">Format / Venue</span>
                    <span className="side-val">{event.venue}</span>
                  </div>
                </div>

                <div className="sidebar-meta-row">
                  <FiShield className="side-ico" />
                  <div>
                    <span className="side-label">Eligibility</span>
                    <span className="side-val">{event.eligibility}</span>
                  </div>
                </div>

                <div className="sidebar-meta-row">
                  <FiUsers className="side-ico" />
                  <div>
                    <span className="side-label">Capacity Status</span>
                    <span className="side-val">
                      {isCapacityFull
                        ? "Capacity Full"
                        : `${spotsRemaining} spots remaining`}
                    </span>
                  </div>
                </div>

                {event.registrationDeadline && (
                  <div className="sidebar-meta-row">
                    <FiAlertCircle className="side-ico" />
                    <div>
                      <span className="side-label">Registration Deadline</span>
                      <span className="side-val">{event.registrationDeadline}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Area */}
              <div className="sidebar-action-area">
                {isCompleted ? (
                  <div className="action-completed-box">
                    <span>This event has concluded.</span>
                  </div>
                ) : completedPass ? (
                  <div className="action-registered-box">
                    <div className="pass-status-row">
                      <FiCheckCircle className="pass-ico" />
                      <span>Registration Confirmed</span>
                    </div>
                    <span className="pass-id-text">
                      Pass ID: {completedPass.registrationId}
                    </span>
                    <button
                      type="button"
                      className="portal-shortcut-btn"
                      onClick={() => setIsModalOpen(true)}
                    >
                      View / Print Ticket Pass
                    </button>
                  </div>
                ) : isCapacityFull ? (
                  <div className="action-full-box">
                    <span>Registration Full</span>
                  </div>
                ) : isDeadlinePassed ? (
                  <div className="action-closed-box">
                    <span>Registration Deadline Passed</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="primary-register-btn"
                    onClick={handleOpenRegistration}
                  >
                    Register Now
                  </button>
                )}

                <p className="auth-helper-note">
                  * Free registration is open to students and interns. No account required.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Public Registration Modal */}
      <PublicRegistrationModal
        event={event}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onRegistrationSuccess={handleRegistrationSuccess}
      />
    </>
  );
}

export default EventDetailPage;
