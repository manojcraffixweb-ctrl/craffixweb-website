import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiCalendar,
  FiClock,
  FiMapPin,
  FiUsers,
  FiArrowRight,
} from "react-icons/fi";
import { getRegistrationUrl } from "../../../config/innovathon";
import eventService from "../../../services/eventService";
import PublicRegistrationModal from "../../Events/PublicRegistrationModal";
import "./UpcomingEvents.css";

function UpcomingEvents() {
  const [events, setEvents] = useState([]);
  const [selectedEventForReg, setSelectedEventForReg] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const upcoming = eventService.getUpcomingPublishedEvents(3);
    setEvents(upcoming);
  }, []);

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
    const upcoming = eventService.getUpcomingPublishedEvents(3);
    setEvents(upcoming);
  };

  return (
    <section className="upcoming-events-section" id="upcoming-events">
      <div className="upcoming-events-container">
        {/* Header */}
        <div className="upcoming-events-header">
          <div className="events-header-left">
            <span className="events-subtag">OPPORTUNITIES & EXPERIENCES</span>
            <h2 className="events-main-heading">Upcoming Events</h2>
            <p className="events-subheading">
              Discover opportunities to learn, connect, collaborate and showcase your skills through CraffixWeb events.
            </p>
          </div>

          <Link to="/events" className="view-all-events-btn">
            <span>View All Events</span>
            <FiArrowRight className="btn-arrow-ico" />
          </Link>
        </div>

        {/* Content Grid or Empty State */}
        {events.length === 0 ? (
          <div className="events-empty-state">
            <div className="empty-state-icon-box">
              <FiCalendar />
            </div>
            <h3>No Upcoming Events Scheduled</h3>
            <p>
              We are currently finalizing dates for upcoming engineering workshops, hackathons, and technical webinars. Check back soon or view our past event archives.
            </p>
            <Link to="/events" className="empty-explore-btn">
              Explore Event Catalog
            </Link>
          </div>
        ) : (
          <div className="upcoming-events-grid">
            {events.map((event, idx) => {
              const isFull = event.capacity && event.registeredCount >= event.capacity;
              const spotsRemaining = Math.max(0, (event.capacity || 0) - (event.registeredCount || 0));

              return (
                <motion.div
                  key={event.eventId}
                  className="homepage-event-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  {/* Banner */}
                  <div
                    className="event-card-media"
                    onClick={() => navigate(`/events/${event.eventId}`)}
                  >
                    <img src={event.banner} alt={event.title} className="event-card-img" loading="lazy" />
                    <div className="event-category-badge">{event.category}</div>
                    <div className={`event-mode-badge ${(event.mode || "offline").toLowerCase()}`}>
                      {event.mode}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="event-card-body">
                    <h3 className="event-card-title">
                      <Link to={`/events/${event.eventId}`}>{event.title}</Link>
                    </h3>

                    <p className="event-card-desc">{event.description}</p>

                    {/* Metadata Row */}
                    <div className="event-meta-list">
                      <div className="event-meta-item">
                        <FiCalendar className="meta-ico" />
                        <span>{event.startDate}</span>
                      </div>
                      <div className="event-meta-item">
                        <FiClock className="meta-ico" />
                        <span>{event.startTime}</span>
                      </div>
                      <div className="event-meta-item">
                        <FiMapPin className="meta-ico" />
                        <span className="meta-venue-text">{event.venue}</span>
                      </div>
                      <div className="event-meta-item">
                        <FiUsers className="meta-ico" />
                        <span>
                          {isFull
                            ? "Capacity Full"
                            : `${spotsRemaining} spots available`}
                        </span>
                      </div>
                    </div>

                    {/* Action Footer */}
                    <div className="event-card-footer">
                      <div className={`event-status-pill ${isFull ? "full" : "open"}`}>
                        <span>{isFull ? "Capacity Full" : "Registration Open"}</span>
                      </div>

                      <div className="homepage-card-btn-group">
                        <button
                          type="button"
                          className="event-details-btn"
                          onClick={() => navigate(`/events/${event.eventId}`)}
                        >
                          Details
                        </button>

                        {!isFull && (
                          <button
                            type="button"
                            className="event-register-btn"
                            onClick={(e) => handleRegisterClick(e, event)}
                          >
                            Register
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Public Registration Modal */}
      {selectedEventForReg && (
        <PublicRegistrationModal
          event={selectedEventForReg}
          isOpen={!!selectedEventForReg}
          onClose={() => setSelectedEventForReg(null)}
          onRegistrationSuccess={handleRegistrationComplete}
        />
      )}
    </section>
  );
}

export default UpcomingEvents;
