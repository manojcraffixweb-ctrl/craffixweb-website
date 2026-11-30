import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useLocation } from "react-router-dom";
import {
  FiUsers,
  FiTarget,
  FiLayers,
  FiCode,
  FiTrendingUp,
  FiCpu,
  FiBookOpen,
  FiBriefcase,
  FiGlobe,
  FiChevronDown,
  FiArrowRight,
  FiArrowLeft,
  FiMonitor,
} from "react-icons/fi";
import craffixLogo from "../../assets/logos/CraffixWeb-Logo.png";
import {
  INNOVATHON_FEATURES,
  CHALLENGE_STREAMS,
  HACKATHON_PROCESS_STEPS,
} from "../../data/innovathonData";
import { INNOVATHON_APPLY_URL } from "../../config/innovathon";
import "./InnovathonLandingPage.css";

const FEATURE_ICONS = [FiUsers, FiTarget, FiLayers, FiCode, FiTrendingUp];
const STREAM_ICONS = [FiCpu, FiBookOpen, FiBriefcase, FiGlobe];

function InnovathonTrophyVisual() {
  return (
    <div className="inno-visual-stage" aria-hidden="true">
      {/* Cyan circular light effects & soft glow */}
      <div className="inno-glow-backdrop" />
      <div className="inno-orbit-ring ring-outer" />
      <div className="inno-orbit-ring ring-inner" />

      {/* Minimal digital particles */}
      <span className="inno-particle p1" />
      <span className="inno-particle p2" />
      <span className="inno-particle p3" />
      <span className="inno-particle p4" />

      {/* Subtle coding laptop visual */}
      <div className="inno-float-panel panel-laptop">
        <div className="panel-mini-head">
          <FiMonitor className="panel-ico" />
          <span>MVP Build</span>
        </div>
        <div className="panel-code-lines">
          <span className="code-l1" />
          <span className="code-l2" />
          <span className="code-l3" />
        </div>
      </div>

      {/* AI technology illustration node */}
      <div className="inno-float-panel panel-ai">
        <div className="panel-mini-head">
          <FiCpu className="panel-ico" />
          <span>AI &amp; Innovation</span>
        </div>
        <svg className="panel-ai-net" viewBox="0 0 84 26" fill="none">
          <circle cx="10" cy="13" r="3.5" fill="#00D9FF" />
          <circle cx="42" cy="6" r="3.5" fill="#2563EB" />
          <circle cx="42" cy="20" r="3.5" fill="#00D9FF" />
          <circle cx="74" cy="13" r="3.5" fill="#F5B52E" />
          <path
            d="M13 12L39 7M13 14L39 19M45 7L71 12M45 19L71 14"
            stroke="#38BDF8"
            strokeOpacity="0.65"
            strokeWidth="1.3"
          />
        </svg>
      </div>

      {/* Large Prominent 3D Golden Trophy */}
      <svg
        className="inno-trophy-svg"
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="innoGoldBody" x1="60" y1="24" x2="180" y2="156" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="30%" stopColor="#F5B52E" />
            <stop offset="72%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>
          <linearGradient id="innoGoldShine" x1="74" y1="30" x2="112" y2="136" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFBEB" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#FDE68A" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="innoGoldRim" x1="58" y1="30" x2="182" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5B52E" />
            <stop offset="50%" stopColor="#FEF9C3" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
          <linearGradient id="innoHandleGrad" x1="24" y1="42" x2="76" y2="110" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
          <linearGradient id="innoBaseGrad" x1="70" y1="168" x2="170" y2="216" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0B1B38" />
            <stop offset="50%" stopColor="#050D20" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>
        </defs>

        {/* Ground Shadow */}
        <ellipse cx="120" cy="218" rx="64" ry="9" fill="#00D9FF" fillOpacity="0.16" />

        {/* Handles */}
        <path
          d="M68 46C43 46 32 63 36 82C40 99 54 108 72 108"
          stroke="url(#innoHandleGrad)"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M172 46C197 46 208 63 204 82C200 99 186 108 168 108"
          stroke="url(#innoHandleGrad)"
          strokeWidth="9"
          strokeLinecap="round"
        />

        {/* Cup Body */}
        <path
          d="M62 32H178L169 98C164 130 145 148 120 148C95 148 76 130 71 98L62 32Z"
          fill="url(#innoGoldBody)"
        />
        {/* Specular Highlight */}
        <path
          d="M72 37H104L99 98C98 119 105 135 115 143C95 140 80 124 76 98L72 37Z"
          fill="url(#innoGoldShine)"
        />

        {/* Rim */}
        <ellipse cx="120" cy="32" rx="59" ry="10" fill="url(#innoGoldRim)" />
        <ellipse cx="120" cy="32" rx="48" ry="6" fill="#78350F" fillOpacity="0.6" />

        {/* Center Crest */}
        <circle
          cx="120"
          cy="84"
          r="19"
          fill="#050D20"
          fillOpacity="0.28"
          stroke="#FEF3C7"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        <path
          d="M120 71L123.9 79L132.8 80.3L126.4 86.5L127.9 95.3L120 91.1L112.1 95.3L113.6 86.5L107.2 80.3L116.1 79L120 71Z"
          fill="#FEF9C3"
        />

        {/* Stem */}
        <path d="M108 147H132L138 170H102L108 147Z" fill="url(#innoGoldBody)" />
        <rect x="96" y="168" width="48" height="7" rx="3.5" fill="url(#innoGoldRim)" />

        {/* Pedestal */}
        <rect
          x="74"
          y="175"
          width="92"
          height="14"
          rx="4"
          fill="url(#innoBaseGrad)"
          stroke="#00D9FF"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <rect
          x="60"
          y="189"
          width="120"
          height="23"
          rx="6"
          fill="url(#innoBaseGrad)"
          stroke="#2563EB"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <rect x="90" y="196" width="60" height="8" rx="3" fill="#F5B52E" />
      </svg>
    </div>
  );
}

function InnovathonLandingPage({ event, onRegistrationSuccess }) {
  const { hash } = useLocation();
  const [expandedStreams, setExpandedStreams] = useState({
    "stream-1": true,
    "stream-2": true,
    "stream-3": true,
    "stream-4": true,
  });

  useEffect(() => {
    if (hash === "#event-registration-section" || hash === "#innovathon-challenges") {
      const targetId = hash.slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          if (targetId === "event-registration-section") {
            const input = document.getElementById("studentName");
            if (input) input.focus({ preventScroll: true });
          }
        }, 120);
      }
    }
  }, [hash]);

  const toggleStream = (streamId) => {
    setExpandedStreams((prev) => ({
      ...prev,
      [streamId]: !prev[streamId],
    }));
  };

  const scrollToSection = (sectionId, focusInputId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      if (focusInputId) {
        const input = document.getElementById(focusInputId);
        if (input) {
          setTimeout(() => input.focus({ preventScroll: true }), 450);
        }
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>INNOVATHON 2026 | CraffixWeb Technologies &amp; CSE, SRIT</title>
        <meta
          name="description"
          content="INNOVATHON 2026 — A Student Innovation & Hackathon Programme jointly organised by CraffixWeb Technologies and the Department of Computer Science and Engineering, SRIT."
        />
      </Helmet>

      <div className="innovathon-page">
        {/* ==========================================================
            1. HERO SECTION
        ========================================================== */}
        <section className="inno-hero" id="innovathon-hero">
          <div className="inno-hero-lighting" aria-hidden="true" />
          <div className="inno-hero-grid-bg" aria-hidden="true" />

          <div className="inno-container">
            {/* Back link */}
            <div className="inno-breadcrumb">
              <Link to="/events" className="inno-back-link">
                <FiArrowLeft />
                <span>Back to Events</span>
              </Link>
            </div>

            {/* Top Institutional Branding Bar */}
            <div className="inno-branding-bar">
              <div className="inno-brand-left">
                <img
                  src={craffixLogo}
                  alt="CraffixWeb Technologies"
                  className="inno-brand-logo"
                />
                <div className="inno-brand-text">
                  <span className="brand-role">INDUSTRY PARTNER</span>
                  <strong>CraffixWeb Technologies</strong>
                </div>
              </div>

              <div className="inno-brand-right">
                <div className="inno-brand-text align-right">
                  <span className="brand-role">ACADEMIC HOST</span>
                  <strong>Department of Computer Science and Engineering, SRIT</strong>
                </div>
              </div>
            </div>

            {/* Hero Two-Column Content */}
            <div className="inno-hero-grid">
              <div className="inno-hero-left">
                <span className="inno-subtitle-pill">
                  A Student Innovation &amp; Hackathon Programme.
                </span>

                <h1 className="inno-main-title">INNOVATHON 2026</h1>

                <p className="inno-tagline">Think. Innovate. Build. Transform.</p>

                <p className="inno-organiser">
                  Organised by:{" "}
                  <strong>
                    CraffixWeb Technologies and Department of Computer Science and Engineering, SRIT.
                  </strong>
                </p>

                <p className="inno-hero-desc">
                  Identify real-world problems. Collaborate with talented teams. Build practical
                  technology solutions. Turn promising ideas into products.
                </p>

                <div className="inno-hero-actions">
                  <button
                    type="button"
                    className="inno-btn-primary"
                    onClick={() => { window.location.href = INNOVATHON_APPLY_URL; }}
                  >
                    <span>REGISTER YOUR TEAM</span>
                    <FiArrowRight />
                  </button>

                  <button
                    type="button"
                    className="inno-btn-secondary"
                    onClick={() => scrollToSection("innovathon-challenges")}
                  >
                    <span>EXPLORE CHALLENGES</span>
                  </button>
                </div>
              </div>

              <div className="inno-hero-right">
                <InnovathonTrophyVisual />
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================================
            2. FEATURE HIGHLIGHTS STRIP
        ========================================================== */}
        <section className="inno-features-strip" aria-label="Programme Highlights">
          <div className="inno-container">
            <div className="inno-features-grid">
              {INNOVATHON_FEATURES.map((label, idx) => {
                const Icon = FEATURE_ICONS[idx];
                return (
                  <div className="inno-feature-item" key={label}>
                    <div className="inno-feature-icon">
                      <Icon />
                    </div>
                    <span>{label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ==========================================================
            3. ABOUT INNOVATHON 2026
        ========================================================== */}
        <section className="inno-about-section" id="about-innovathon">
          <div className="inno-container">
            <div className="inno-about-card">
              <span className="inno-section-eyebrow">ABOUT THE PROGRAMME</span>
              <h2 className="inno-section-heading">ABOUT INNOVATHON 2026</h2>

              <div className="inno-about-columns">
                <p>
                  INNOVATHON 2026 is a student-focused innovation and hackathon programme jointly
                  organised by CraffixWeb Technologies and the Department of Computer Science and
                  Engineering, SRIT. It is designed to help students identify meaningful real-world
                  problems, collaborate in teams, build practical technology solutions, and explore
                  how promising ideas can progress towards products.
                </p>
                <p>
                  The event combines online selection rounds with an intensive in-person final
                  hackathon. Students do not need to arrive with a completed product. Teams are
                  expected to demonstrate clear problem understanding, a feasible solution
                  approach, and a working minimum viable product during the final round.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================================
            4. THE FOUR CHALLENGE STREAMS (ALL 25 TRACKS)
        ========================================================== */}
        <section className="inno-challenges-section" id="innovathon-challenges">
          <div className="inno-container">
            <div className="inno-section-header">
              <span className="inno-section-eyebrow">PROBLEM STATEMENTS</span>
              <h2 className="inno-section-heading">THE FOUR CHALLENGE STREAMS</h2>
              <p className="inno-section-desc">
                The 25 curated problem statements are grouped under four streams. Teams will select
                a challenge from one of these areas and build a focused, demonstrable solution.
              </p>
            </div>

            <div className="inno-streams-grid">
              {CHALLENGE_STREAMS.map((stream, idx) => {
                const StreamIcon = STREAM_ICONS[idx];
                const isExpanded = !!expandedStreams[stream.id];

                return (
                  <article className="inno-stream-card" key={stream.id}>
                    <button
                      type="button"
                      className="inno-stream-header"
                      onClick={() => toggleStream(stream.id)}
                      aria-expanded={isExpanded}
                    >
                      <div className="inno-stream-icon-box">
                        <StreamIcon />
                      </div>

                      <div className="inno-stream-meta">
                        <div className="inno-stream-top-tags">
                          <span className="stream-num">{stream.number}</span>
                          <span className="stream-count">
                            {stream.trackCount} Problem Tracks
                          </span>
                        </div>
                        <h3 className="inno-stream-title">{stream.title}</h3>
                      </div>

                      <FiChevronDown
                        className={`inno-stream-chevron ${isExpanded ? "open" : ""}`}
                      />
                    </button>

                    {isExpanded && (
                      <ol className="inno-track-list">
                        {stream.tracks.map((track, tIdx) => (
                          <li key={tIdx} className="inno-track-item">
                            <span className="track-index">
                              {String(tIdx + 1).padStart(2, "0")}
                            </span>
                            <span className="track-text">{track}</span>
                          </li>
                        ))}
                      </ol>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ==========================================================
            5. HACKATHON PROCESS
        ========================================================== */}
        <section className="inno-process-section" id="innovathon-process">
          <div className="inno-container">
            <div className="inno-section-header">
              <span className="inno-section-eyebrow">HOW IT WORKS</span>
              <h2 className="inno-section-heading">HACKATHON PROCESS</h2>
              <p className="inno-section-desc">
                From selecting a real-world problem to demonstrating a working MVP in the final
                round.
              </p>
            </div>

            <div className="inno-process-grid">
              {HACKATHON_PROCESS_STEPS.map((item) => (
                <div className="inno-process-card" key={item.step}>
                  <span className="process-step-num">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==========================================================
            6. REGISTRATION SECTION
        ========================================================== */}
        <section className="inno-register-section" id="innovathon-register">
          <div className="inno-container">
            <div className="inno-register-banner">
              <span className="inno-section-eyebrow">JOIN INNOVATHON 2026</span>
              <h2 className="inno-section-heading">HAVE AN IDEA? LET&apos;S BUILD IT.</h2>
              <p className="inno-section-desc">
                Bring your creativity, collaborate with your team and turn real-world challenges into
                practical technology solutions.
              </p>
              <button
                type="button"
                className="inno-btn-primary"
                onClick={() => { window.location.href = INNOVATHON_APPLY_URL; }}
              >
                <span>REGISTER YOUR TEAM</span>
                <FiArrowRight />
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default InnovathonLandingPage;
