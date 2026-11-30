import "./ContactInfo.css";

import Container from "../../common/Container/Container";
import logo from "../../../assets/logos/CraffixWeb-Logo.png";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaLayerGroup,
  FaBolt,
  FaCode,
} from "react-icons/fa";

const BENEFIT_CHIPS = [
  {
    icon: FaLayerGroup,
    label: "Free Project Consultation",
    accent: "cyan",
  },
  {
    icon: FaBolt,
    label: "Response Within 24 Hours",
    accent: "violet",
  },
  {
    icon: FaCode,
    label: "Custom Digital Solutions",
    accent: "cyan",
  },
];

const CONTACT_ITEMS = [
  {
    icon: FaPhoneAlt,
    title: "Phone",
    value: "+91 94890 19726",
    href: "tel:+919489019726",
  },
  {
    icon: FaEnvelope,
    title: "Email",
    value: "info@craffixweb.com",
    href: "mailto:info@craffixweb.com",
  },
  {
    icon: FaMapMarkerAlt,
    title: "Location",
    value: "Coimbatore, Tamil Nadu, India",
  },
  {
    icon: FaClock,
    title: "Working Hours",
    value: "Mon – Sat",
  },
];

function ContactInfo() {
  return (
    <section className="contact-info">
      {/* Ambient Background Layers */}
      <div className="ci-bg" aria-hidden="true">
        <div className="ci-glow ci-glow--left" />
        <div className="ci-glow ci-glow--right" />
        <div className="ci-glow ci-glow--bottom" />
      </div>

      <Container>
        <div className="contact-wrapper">
          {/* LEFT SECTION */}
          <div className="contact-left">
            <div className="ci-tag">
              <span>GET IN TOUCH</span>
              <span className="ci-tag-line" aria-hidden="true" />
            </div>

            <h2 className="ci-heading">
              Let&apos;s Build Something Amazing{" "}
              <span className="ci-heading-highlight">
                Together
                <svg
                  className="ci-swoosh"
                  viewBox="0 0 260 18"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="ci-swoosh-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#22d3ee" />
                      <stop offset="55%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#a855f7" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M4 13 C75 3, 185 3, 256 11"
                    stroke="url(#ci-swoosh-grad)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <p className="ci-description">
              Whether you&apos;re looking for a website, mobile application,
              AI-powered solution, branding, or ongoing technical support, our
              team is ready to help turn your ideas into reality.
            </p>

            {/* Three Modern Compact Benefit Chips */}
            <div className="contact-highlights">
              {BENEFIT_CHIPS.map((chip) => {
                const Icon = chip.icon;
                return (
                  <div
                    key={chip.label}
                    className={`ci-chip ci-chip--${chip.accent}`}
                  >
                    <span className="ci-chip-icon">
                      <Icon />
                    </span>
                    <span className="ci-chip-label">{chip.label}</span>
                  </div>
                );
              })}
            </div>

            {/* Softly Blended Software Workspace Visual */}
            <div className="ci-workspace" aria-hidden="true">
              <div className="ci-workspace-laptop">
                <div className="ci-laptop-screen">
                  <div className="ci-laptop-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="ci-laptop-code">
                    <div className="ci-code-symbol">&lt;/&gt;</div>
                    <div className="ci-code-bars">
                      <span style={{ width: "68%" }} />
                      <span style={{ width: "86%" }} />
                      <span style={{ width: "52%" }} />
                      <span style={{ width: "74%" }} />
                    </div>
                  </div>
                </div>
                <div className="ci-laptop-base" />
              </div>

              <div className="ci-workspace-plant">
                <svg viewBox="0 0 90 100" fill="none">
                  <defs>
                    <linearGradient id="ci-leaf-l" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.65" />
                      <stop offset="100%" stopColor="#1e3a5f" />
                    </linearGradient>
                    <linearGradient id="ci-leaf-r" x1="100%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#a855f7" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#172554" />
                    </linearGradient>
                    <linearGradient id="ci-pot" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#334155" />
                      <stop offset="55%" stopColor="#475569" />
                      <stop offset="100%" stopColor="#1e293b" />
                    </linearGradient>
                  </defs>
                  <path d="M45 58 C34 42, 12 36, 8 22 C24 22, 40 34, 45 58 Z" fill="url(#ci-leaf-l)" />
                  <path d="M45 58 C38 35, 28 16, 36 4 C46 16, 48 38, 45 58 Z" fill="url(#ci-leaf-l)" />
                  <path d="M45 58 C56 40, 76 32, 82 18 C64 20, 50 35, 45 58 Z" fill="url(#ci-leaf-r)" />
                  <path d="M45 58 C52 34, 62 18, 56 6 C46 18, 44 38, 45 58 Z" fill="url(#ci-leaf-r)" />
                  <path d="M45 58 C28 52, 14 54, 10 44 C24 42, 36 48, 45 58 Z" fill="url(#ci-leaf-l)" opacity="0.8" />
                  <path d="M45 58 C62 50, 76 52, 80 42 C66 40, 54 46, 45 58 Z" fill="url(#ci-leaf-r)" opacity="0.8" />
                  <path d="M24 58 L66 58 L61 92 C60 95, 30 95, 29 92 Z" fill="url(#ci-pot)" />
                  <ellipse cx="45" cy="58" rx="21" ry="4" fill="#1e293b" stroke="#64748b" strokeOpacity="0.4" />
                </svg>
              </div>

              <div className="ci-workspace-mug">
                <div className="ci-mug-handle" />
                <div className="ci-mug-body">
                  <div className="ci-mug-rim" />
                  <img src={logo} alt="" className="ci-mug-logo" />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SECTION: Glassmorphism Contact Details Panel */}
          <div className="contact-right-wrap">
            {/* Floating Heading */}
            <div className="ci-floating-heading">
              <span className="ci-floating-icon">
                <FaEnvelope />
              </span>
              <span>Contact Details</span>
            </div>

            <div className="contact-right">
              {/* Digital Globe Watermark */}
              <div className="ci-globe-watermark" aria-hidden="true">
                <svg viewBox="0 0 180 180" fill="none">
                  <defs>
                    <radialGradient id="ci-globe-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.32" />
                      <stop offset="65%" stopColor="#3b82f6" stopOpacity="0.12" />
                      <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="90" cy="90" r="82" fill="url(#ci-globe-glow)" />
                  <circle
                    cx="90"
                    cy="90"
                    r="66"
                    stroke="#38bdf8"
                    strokeOpacity="0.32"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                  />
                  <ellipse
                    cx="90"
                    cy="90"
                    rx="38"
                    ry="66"
                    stroke="#38bdf8"
                    strokeOpacity="0.25"
                    strokeWidth="1"
                    strokeDasharray="2 4"
                  />
                  <ellipse
                    cx="90"
                    cy="90"
                    rx="18"
                    ry="66"
                    stroke="#38bdf8"
                    strokeOpacity="0.18"
                    strokeWidth="1"
                    strokeDasharray="2 4"
                  />
                  <ellipse
                    cx="90"
                    cy="90"
                    rx="66"
                    ry="24"
                    stroke="#38bdf8"
                    strokeOpacity="0.24"
                    strokeWidth="1"
                    strokeDasharray="2 4"
                  />
                  <ellipse
                    cx="90"
                    cy="62"
                    rx="56"
                    ry="14"
                    stroke="#38bdf8"
                    strokeOpacity="0.2"
                    strokeWidth="1"
                    strokeDasharray="2 4"
                  />
                  <ellipse
                    cx="90"
                    cy="118"
                    rx="56"
                    ry="14"
                    stroke="#38bdf8"
                    strokeOpacity="0.2"
                    strokeWidth="1"
                    strokeDasharray="2 4"
                  />
                  <circle cx="58" cy="56" r="2.2" fill="#38bdf8" fillOpacity="0.65" />
                  <circle cx="116" cy="70" r="2.5" fill="#22d3ee" fillOpacity="0.7" />
                  <circle cx="98" cy="112" r="2" fill="#a855f7" fillOpacity="0.65" />
                  <circle cx="68" cy="102" r="1.8" fill="#38bdf8" fillOpacity="0.55" />
                </svg>
              </div>

              <div className="ci-rows">
                {CONTACT_ITEMS.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} className="contact-row">
                      <div className="contact-icon">
                        <Icon />
                      </div>
                      <div className="ci-row-body">
                        <h3>{item.title}</h3>
                        {item.href ? (
                          <p>
                            <a href={item.href}>{item.value}</a>
                          </p>
                        ) : (
                          <p>{item.value}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Subtle Brand Watermark */}
              <img
                src={logo}
                alt=""
                className="ci-brand-watermark"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ContactInfo;
