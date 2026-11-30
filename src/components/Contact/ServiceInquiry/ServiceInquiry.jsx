import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowRight,
  FaLayerGroup,
  FaCode,
  FaAward,
} from "react-icons/fa";
import "./ServiceInquiry.css";

import Container from "../../common/Container/Container";
import services from "./services";

const ACHIEVEMENTS = [
  {
    icon: FaLayerGroup,
    value: "15+",
    label: "Projects",
    accent: "cyan",
  },
  {
    icon: FaCode,
    value: "20+",
    label: "Technologies",
    accent: "blue",
  },
  {
    icon: FaAward,
    value: "100%",
    label: "Commitment",
    accent: "violet",
  },
];

const TIMELINE_DOTS = [
  { cx: 46, cy: 36 },
  { cx: 30, cy: 112 },
  { cx: 22, cy: 188 },
  { cx: 22, cy: 264 },
  { cx: 30, cy: 340 },
  { cx: 46, cy: 416 },
];

function ServiceInquiry() {
  const [activeService, setActiveService] = useState(services[0]);
  const navigate = useNavigate();

  const handleDiscussService = (service) => {
    navigate("/book-consultation", {
      state: { service: service.title },
    });
  };

  return (
    <section className="service-inquiry">
      {/* Ambient Background Glows */}
      <div className="si-bg" aria-hidden="true">
        <div className="si-glow si-glow--left" />
        <div className="si-glow si-glow--right" />
        <div className="si-glow si-glow--bottom" />
      </div>

      <Container>
        {/* TOP HEADER */}
        <div className="si-top-header">
          <div className="si-badge-row">
            <span className="si-badge-line si-badge-line--left" aria-hidden="true" />
            <span className="si-badge">OUR SERVICES</span>
            <span className="si-badge-line si-badge-line--right" aria-hidden="true" />
          </div>

          <h2 className="si-top-title">
            What Do You Need{" "}
            <span className="si-gradient-text">Help With?</span>
          </h2>

          <p className="si-top-desc">
            Select the service that best matches your business goals. We&apos;ll
            tailor the perfect solution for your requirements.
          </p>
        </div>

        {/* MAIN 3-COLUMN CONTENT */}
        <div className="si-main-grid">
          {/* LEFT SECTION */}
          <div className="si-left">
            <h3 className="si-left-title">
              Build the Right Solution for{" "}
              <span className="si-gradient-text">Your Business.</span>
            </h3>

            <div className="si-left-divider" aria-hidden="true" />

            <p className="si-left-desc">
              From modern websites and web applications to AI-powered solutions
              and digital branding, we create scalable, high-performance
              solutions that drive real business growth.
            </p>
          </div>

          {/* CENTER SECTION: Software Development Illustration */}
          <div className="si-center">
            <div className="si-illustration" aria-hidden="true">
              {/* Ambient Rings */}
              <div className="si-ring si-ring--cyan" />
              <div className="si-ring si-ring--violet" />

              {/* Floating Code Window Behind Laptop */}
              <div className="si-floating-code">
                <span style={{ width: "55%" }} />
                <span style={{ width: "82%" }} />
                <span style={{ width: "66%" }} />
                <span style={{ width: "44%" }} />
              </div>

              {/* Potted Plant */}
              <div className="si-plant">
                <svg viewBox="0 0 90 100" fill="none">
                  <defs>
                    <linearGradient id="si-leaf-l" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#1e3a5f" />
                    </linearGradient>
                    <linearGradient id="si-leaf-r" x1="100%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.55" />
                      <stop offset="100%" stopColor="#172554" />
                    </linearGradient>
                    <linearGradient id="si-pot" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#cbd5e1" />
                      <stop offset="60%" stopColor="#94a3b8" />
                      <stop offset="100%" stopColor="#475569" />
                    </linearGradient>
                  </defs>
                  <path d="M45 58 C34 42, 12 36, 8 22 C24 22, 40 34, 45 58 Z" fill="url(#si-leaf-l)" />
                  <path d="M45 58 C38 35, 28 16, 36 4 C46 16, 48 38, 45 58 Z" fill="url(#si-leaf-l)" />
                  <path d="M45 58 C56 40, 76 32, 82 18 C64 20, 50 35, 45 58 Z" fill="url(#si-leaf-r)" />
                  <path d="M45 58 C52 34, 62 18, 56 6 C46 18, 44 38, 45 58 Z" fill="url(#si-leaf-r)" />
                  <path d="M26 58 L64 58 L59 90 C58 93, 32 93, 31 90 Z" fill="url(#si-pot)" />
                </svg>
              </div>

              {/* Open Laptop */}
              <div className="si-laptop">
                <div className="si-laptop-screen">
                  <div className="si-laptop-topbar">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="si-laptop-body">
                    <div className="si-code-symbol">&lt;/&gt;</div>
                    <div className="si-code-lines">
                      <span style={{ width: "62%" }} />
                      <span style={{ width: "80%" }} />
                      <span style={{ width: "48%" }} />
                    </div>
                  </div>
                </div>
                <div className="si-laptop-base" />
              </div>

              {/* Glowing Base Platform */}
              <div className="si-platform" />
            </div>

            {/* Interactive Active Service Quick-Action */}
            <div className="si-active-pill">
              <div className="si-active-pill-info">
                <span className="si-active-pill-title">{activeService.title}</span>
                <span className="si-active-pill-meta">
                  {activeService.features.slice(0, 2).join(" • ")}
                </span>
              </div>
              <button
                type="button"
                className="si-discuss-btn"
                onClick={() => handleDiscussService(activeService)}
              >
                <span>Discuss</span>
                <FaArrowRight />
              </button>
            </div>
          </div>

          {/* RIGHT SECTION: Curved Timeline + 6 Service Cards */}
          <div className="si-right">
            <svg
              className="si-timeline-svg"
              viewBox="0 0 60 452"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="si-timeline-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="#a855f7" stopOpacity="0.9" />
                </linearGradient>
              </defs>
              <path
                d="M46 36 C16 140, 16 312, 46 416"
                stroke="url(#si-timeline-grad)"
                strokeWidth="1.6"
                strokeOpacity="0.65"
              />
              {TIMELINE_DOTS.map((dot, idx) => {
                const isActive = services[idx]?.id === activeService.id;
                return (
                  <g key={idx}>
                    {isActive && (
                      <circle
                        cx={dot.cx}
                        cy={dot.cy}
                        r="9"
                        fill="#22d3ee"
                        fillOpacity="0.22"
                      />
                    )}
                    <circle
                      cx={dot.cx}
                      cy={dot.cy}
                      r={isActive ? "4.5" : "3.2"}
                      fill={isActive ? "#22d3ee" : idx > 2 ? "#a855f7" : "#38bdf8"}
                    />
                  </g>
                );
              })}
            </svg>

            <div className="si-cards-list">
              {services.map((service) => {
                const Icon = service.icon;
                const isActive = activeService.id === service.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    className={`si-service-card ${isActive ? "is-active" : ""}`}
                    onClick={() => setActiveService(service)}
                  >
                    <span className="si-service-icon">
                      <Icon />
                    </span>

                    <span className="si-service-text">
                      <span className="si-service-title">{service.title}</span>
                      <span className="si-service-desc">
                        {service.shortDescription}
                      </span>
                    </span>

                    <span className="si-service-arrow">
                      <FaArrowRight />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* BOTTOM: 3 Compact Achievement Cards */}
        <div className="si-achievements">
          {ACHIEVEMENTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={`si-achievement-card si-achievement-card--${item.accent}`}
              >
                <span className="si-achievement-icon">
                  <Icon />
                </span>
                <div className="si-achievement-text">
                  <span className="si-achievement-value">{item.value}</span>
                  <span className="si-achievement-label">{item.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default ServiceInquiry;
