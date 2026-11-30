import React, { useState, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  FiSearch,
  FiCalendar,
  FiClock,
  FiMapPin,
  FiUsers,
  FiChevronDown,
} from "react-icons/fi";
import { getRegistrationUrl } from "../../config/innovathon";
import eventService from "../../services/eventService";
import PublicRegistrationModal from "../../components/Events/PublicRegistrationModal";
import "./Events.css";

function Events() {
  const [events, setEvents] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEventForReg, setSelectedEventForReg] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const published = eventService.getPublishedEvents();
    setEvents(published);
  }, []);

  // Filter events based on search query only (No category filters)
  const filteredEvents = useMemo(() => {
    if (!searchQuery.trim()) return events;
    const query = searchQuery.toLowerCase();
    return events.filter((event) => {
      return (
        (event.title || "").toLowerCase().includes(query) ||
        (event.description || "").toLowerCase().includes(query) ||
        (event.category || "").toLowerCase().includes(query) ||
        (event.venue || "").toLowerCase().includes(query)
      );
    });
  }, [events, searchQuery]);

  // Categorize by status sections
  const upcomingEvents = useMemo(
    () => filteredEvents.filter((e) => e.status === "upcoming"),
    [filteredEvents]
  );
  const ongoingEvents = useMemo(
    () => filteredEvents.filter((e) => e.status === "ongoing"),
    [filteredEvents]
  );
  const completedEvents = useMemo(
    () => filteredEvents.filter((e) => e.status === "completed"),
    [filteredEvents]
  );

  const handleRegisterClick = (e, event) => {
    e.stopPropagation();
    const externalUrl = getRegistrationUrl(event);
    if (externalUrl) {
      window.location.href = externalUrl;
      return;
    }
    setSelectedEventForReg(event);
  };

  const handleRegistrationComplete = () => {
    // Refresh events from local state
    setEvents(eventService.getPublishedEvents());
  };

  const scrollToCatalog = () => {
    const catalogEl = document.getElementById("events-catalog");
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const renderEventCard = (event) => {
    const isFull = event.capacity && event.registeredCount >= event.capacity;
    const isCompleted = event.status === "completed";
    const spotsRemaining = Math.max(0, (event.capacity || 0) - (event.registeredCount || 0));

    return (
      <div key={event.eventId} className="events-catalog-card">
        <div className="catalog-card-media" onClick={() => navigate(`/events/${event.eventId}`)}>
          <img src={event.banner} alt={event.title} className="catalog-card-img" loading="lazy" />
          <div className="catalog-category-tag">{event.category}</div>
          <div className={`catalog-mode-tag ${(event.mode || "offline").toLowerCase()}`}>
            {event.mode}
          </div>
        </div>

        <div className="catalog-card-body">
          <h3 className="catalog-card-title">
            <Link to={`/events/${event.eventId}`}>{event.title}</Link>
          </h3>

          <p className="catalog-card-desc">{event.description}</p>

          <div className="catalog-meta-box">
            <div className="meta-row">
              <FiCalendar className="meta-icon" />
              <span>
                {event.startDate}
                {event.endDate && event.endDate !== event.startDate
                  ? ` to ${event.endDate}`
                  : ""}
              </span>
            </div>
            <div className="meta-row">
              <FiClock className="meta-icon" />
              <span>{event.startTime} - {event.endTime}</span>
            </div>
            <div className="meta-row">
              <FiMapPin className="meta-icon" />
              <span className="venue-text">{event.venue}</span>
            </div>
            {!isCompleted && (
              <div className="meta-row">
                <FiUsers className="meta-icon" />
                <span className={isFull ? "meta-full" : "meta-spots"}>
                  {isFull ? "Capacity Full" : `${spotsRemaining} spots available`}
                </span>
              </div>
            )}
          </div>

          <div className="catalog-card-footer">
            {isCompleted ? (
              <span className="status-label completed">Completed</span>
            ) : isFull ? (
              <span className="status-label full">Capacity Reached</span>
            ) : (
              <span className="status-label open">Public Registration Open</span>
            )}

            <div className="catalog-footer-actions">
              <button
                type="button"
                className="catalog-action-btn view-details"
                onClick={() => navigate(`/events/${event.eventId}`)}
              >
                Details
              </button>

              {!isCompleted && !isFull && (
                <button
                  type="button"
                  className="catalog-action-btn register-now"
                  onClick={(e) => handleRegisterClick(e, event)}
                >
                  Register Now
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <Helmet>
        <title>Discover Events. Build Your Future. | CraffixWeb Technologies</title>
        <meta
          name="description"
          content="Explore technology workshops, coding challenges and opportunities to learn, connect and grow with the developer community."
        />
      </Helmet>

      <div className="events-page-wrapper">
        {/* Events Hero */}
        <section className="events-hero-section">
          <div className="events-hero-container">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="events-hero-content"
            >
              <div className="events-hero-badge">
                <span className="badge-glow-dot"></span>
                <span>CRAFFIXWEB STUDENT & INTERN INITIATIVE</span>
              </div>

              <h1 className="events-hero-title">Discover Events. Build Your Future.</h1>

              <p className="events-hero-desc">
                Explore technology workshops, coding challenges and opportunities to learn, connect and grow with the developer community.
              </p>

              <div className="events-hero-cta-row">
                <button
                  type="button"
                  className="events-explore-btn"
                  onClick={scrollToCatalog}
                >
                  <span>Explore Events</span>
                  <FiChevronDown className="btn-down-ico" />
                </button>
              </div>

              {/* Search Bar */}
              <div className="events-search-bar">
                <FiSearch className="search-ico" />
                <input
                  type="text"
                  placeholder="Search events by title, keyword, or venue..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="events-search-input"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="clear-search-btn"
                    onClick={() => setSearchQuery("")}
                  >
                    Clear
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Main Content Area */}
        <div id="events-catalog" className="events-content-container">
          {/* Section 1: Upcoming Events */}
          <section className="events-group-section">
            <div className="group-header">
              <div>
                <h2 className="group-title">Upcoming Events</h2>
                <p className="group-subtitle">
                  Workshops, masterclasses, and hackathons open for free public registration.
                </p>
              </div>
              <span className="group-count-pill">{upcomingEvents.length} Upcoming</span>
            </div>

            {upcomingEvents.length === 0 ? (
              <div className="group-empty-card">
                <p>No upcoming events match your search criteria.</p>
              </div>
            ) : (
              <div className="events-grid-layout">{upcomingEvents.map(renderEventCard)}</div>
            )}
          </section>

          {/* Section 2: Ongoing Events */}
          {ongoingEvents.length > 0 && (
            <section className="events-group-section">
              <div className="group-header">
                <div>
                  <h2 className="group-title">Ongoing Events</h2>
                  <p className="group-subtitle">
                    Active sessions and multi-day activities currently underway.
                  </p>
                </div>
                <span className="group-count-pill ongoing">{ongoingEvents.length} Active</span>
              </div>

              <div className="events-grid-layout">{ongoingEvents.map(renderEventCard)}</div>
            </section>
          )}

          {/* Section 3: Completed Events */}
          <section className="events-group-section">
            <div className="group-header">
              <div>
                <h2 className="group-title">Completed Events</h2>
                <p className="group-subtitle">
                  Concluded technology symposiums, past hackathons, and design sprints.
                </p>
              </div>
              <span className="group-count-pill completed">{completedEvents.length} Concluded</span>
            </div>

            {completedEvents.length === 0 ? (
              <div className="group-empty-card">
                <p>No past events found matching your search.</p>
              </div>
            ) : (
              <div className="events-grid-layout">{completedEvents.map(renderEventCard)}</div>
            )}
          </section>
        </div>
      </div>

      {/* Public Registration Modal (No Auth Required) */}
      {selectedEventForReg && (
        <PublicRegistrationModal
          event={selectedEventForReg}
          isOpen={!!selectedEventForReg}
          onClose={() => setSelectedEventForReg(null)}
          onRegistrationSuccess={handleRegistrationComplete}
        />
      )}
    </>
  );
}

export default Events;
