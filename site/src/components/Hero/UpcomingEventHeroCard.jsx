import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiCalendar, FiArrowRight } from "react-icons/fi";
import { getRegistrationUrl } from "../../config/innovathon";
import eventService from "../../services/eventService";
import innovathonAwardImg from "../../assets/images/innovathon-award-reference-crop.png";

function formatEventDateUpper(dateStr) {
  if (!dateStr) return "TBA";
  const parsed = new Date(dateStr + "T00:00:00");
  if (Number.isNaN(parsed.getTime())) return dateStr.toUpperCase();
  return parsed
    .toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    })
    .toUpperCase();
}

function splitTitleWithYear(title) {
  if (!title) return { main: "", year: "" };
  const match = title.match(/^(.*?)\s+(\d{4})$/);
  if (match) {
    return { main: match[1], year: match[2] };
  }
  return { main: title, year: "" };
}

function TrophyArtwork() {
  return (
    <div className="hec-trophy-wrap">
      <img
        src={innovathonAwardImg}
        alt="INNOVATHON 2026 Award Trophy"
        className="hec-trophy-img"
      />
    </div>
  );
}

function UpcomingEventHeroCard() {
  const navigate = useNavigate();
  const [nextEvent, setNextEvent] = useState(() => eventService.getNextUpcomingEvent());

  useEffect(() => {
    const syncEvent = () => {
      setNextEvent(eventService.getNextUpcomingEvent());
    };
    syncEvent();
    window.addEventListener("storage", syncEvent);
    return () => window.removeEventListener("storage", syncEvent);
  }, []);

  if (!nextEvent) {
    return (
      <div className="hero-event-panel hero-event-fallback">
        <span className="hec-corner-bloom top-right" aria-hidden="true" />
        <span className="hec-corner-bloom bottom-right" aria-hidden="true" />
        <span className="hec-corner-arc top-right" aria-hidden="true" />
        <span className="hec-corner-arc bottom-right" aria-hidden="true" />

        <div className="hec-top-split">
          <TrophyArtwork />
          <div className="hec-vertical-divider" aria-hidden="true" />
          <div className="hec-header-copy">
            <span className="hec-programme-label">
              A Student Innovation &amp; Hackathon Programme.
            </span>
            <h2 className="hec-main-title">
              UPCOMING <span className="hec-title-year">EVENTS</span>
            </h2>
            <p className="hec-tagline">Think. Innovate. Build. Transform.</p>
            <p className="hec-desc">
              We are finalizing dates for our upcoming engineering hackathons and technical workshops.
            </p>
          </div>
        </div>

        <div className="hec-footer">
          <Link to="/events" className="hec-btn-primary">
            <span>EXPLORE EVENTS</span>
            <FiArrowRight />
          </Link>
        </div>
      </div>
    );
  }

  const regStatus = eventService.isEventRegistrationOpen(nextEvent);
  const formattedDate = formatEventDateUpper(nextEvent.startDate);
  const { main: titleMain, year: titleYear } = splitTitleWithYear(nextEvent.title);
  const heroDescription =
    nextEvent.eventId === "innovathon-2026"
      ? "Identify real-world problems. Collaborate with talented teams. Build practical technology solutions."
      : nextEvent.description;

  return (
    <div className="hero-event-panel">
      <span className="hec-corner-bloom top-right" aria-hidden="true" />
      <span className="hec-corner-bloom bottom-right" aria-hidden="true" />
      <span className="hec-corner-arc top-right" aria-hidden="true" />
      <span className="hec-corner-arc bottom-right" aria-hidden="true" />

      <div className="hec-top-split">
        <TrophyArtwork />
        <div className="hec-vertical-divider" aria-hidden="true" />
        <div className="hec-header-copy">
          <span className="hec-programme-label">
            A Student Innovation &amp; Hackathon Programme.
          </span>
          <h2 className="hec-main-title">
            {titleMain}
            {titleYear && <span className="hec-title-year"> {titleYear}</span>}
          </h2>
          {nextEvent.tagline && <p className="hec-tagline">{nextEvent.tagline}</p>}
          <p className="hec-desc">{heroDescription}</p>
        </div>
      </div>

      {/* Rounded Horizontal Info Bar with Thin Vertical Divider */}
      <div className="hec-info-bar">
        <div className="hec-info-item">
          <FiCalendar className="hec-info-ico" />
          <span>{formattedDate}</span>
        </div>

        <span className="hec-info-divider" aria-hidden="true" />

        <div className="hec-info-item">
          <span className={`hec-status-dot ${regStatus.open ? "open" : "closed"}`} />
          <span>{regStatus.open ? "REGISTRATION OPEN" : regStatus.reason.toUpperCase()}</span>
        </div>
      </div>

      <div className="hec-footer">
        {regStatus.open ? (
          <button
            type="button"
            className="hec-btn-primary"
            onClick={() => {
              const externalUrl = getRegistrationUrl(nextEvent);
              if (externalUrl) window.location.href = externalUrl;
              else navigate(`/events/${nextEvent.eventId}#event-registration-section`);
            }}
          >
            <span>REGISTER YOUR TEAM</span>
            <FiArrowRight />
          </button>
        ) : (
          <button type="button" className="hec-btn-primary disabled" disabled>
            {regStatus.reason.toUpperCase()}
          </button>
        )}

        <Link
          to={`/events/${nextEvent.eventId}#innovathon-challenges`}
          className="hec-btn-outline"
        >
          EXPLORE CHALLENGES
        </Link>
      </div>
    </div>
  );
}

export default UpcomingEventHeroCard;
