import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaDesktop,
  FaLayerGroup,
  FaMobileAlt,
  FaCog,
  FaChevronRight,
} from "react-icons/fa";
import "./ContactHero.css";
import Container from "../../common/Container/Container";
import Button from "../../common/Button/Button";
import logo from "../../../assets/logos/CraffixWeb-Logo.png";

const SERVICE_CARDS = [
  { label: "Web Development", icon: FaDesktop },
  { label: "Software Solutions", icon: FaLayerGroup },
  { label: "Mobile Applications", icon: FaMobileAlt },
  { label: "Custom Solutions", icon: FaCog },
];

const CONTACT_DETAILS = [
  {
    icon: FaPhoneAlt,
    text: "+91 94890 19726",
    href: "tel:+919489019726",
  },
  {
    icon: FaEnvelope,
    text: "info@craffixweb.com",
    href: "mailto:info@craffixweb.com",
  },
  {
    icon: FaMapMarkerAlt,
    text: "Coimbatore, Tamil Nadu, India",
  },
];

function ContactHero() {
  const navigate = useNavigate();

  const scrollToForm = () => {
    const el =
      document.querySelector(".service-inquiry") ||
      document.querySelector(".contact-info");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToServices = () => {
    const el =
      document.querySelector(".service-inquiry") ||
      document.querySelector(".contact-info");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="contact-hero">
      {/* Ambient Background Layers */}
      <div className="contact-hero-bg" aria-hidden="true">
        <div className="contact-hero-glow contact-hero-glow--top" />
        <div className="contact-hero-glow contact-hero-glow--right" />
        <div className="contact-hero-glow contact-hero-glow--bottom" />
      </div>

      <Container>
        <div className="contact-hero-grid">
          {/* LEFT SECTION: Preserved Content & Typography */}
          <motion.div
            className="contact-hero-content"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <div className="contact-hero-tag">
              <span>CONTACT US</span>
              <span className="contact-hero-tag-line" aria-hidden="true" />
            </div>

            <h1>
              Let&apos;s Build Something Amazing{" "}
              <span className="contact-hero-highlight">
                Together
                <svg
                  className="contact-hero-swoosh"
                  viewBox="0 0 260 18"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="ch-swoosh-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#22d3ee" />
                      <stop offset="55%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#a855f7" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M4 13 C75 3, 185 3, 256 11"
                    stroke="url(#ch-swoosh-grad)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p>
              Whether you&apos;re looking for a professional website, a custom web
              application, AI-powered solutions, or digital branding services,
              our team is ready to help bring your ideas to life.
            </p>

            <div className="contact-hero-buttons">
              <Button
                className="contact-hero-btn-primary"
                onClick={scrollToForm}
              >
                <span>Start Your Project</span>
                <FaArrowRight className="contact-hero-btn-arrow" />
              </Button>

              <Button
                variant="outline"
                className="contact-hero-btn-outline"
                onClick={() => navigate("/book-consultation")}
              >
                Schedule a Consultation
              </Button>
            </div>
          </motion.div>

          {/* RIGHT SECTION: Technology & Contact Visuals */}
          <motion.div
            className="contact-hero-visual"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.12, ease: "easeOut" }}
          >
            {/* Glassmorphism Contact Information Panel */}
            <div className="contact-hero-glass-panel">
              <div className="contact-hero-glass-header">Get in Touch</div>

              <div className="contact-hero-glass-list">
                {CONTACT_DETAILS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="contact-hero-glass-row">
                      <span className="contact-hero-glass-icon">
                        <Icon />
                      </span>
                      {item.href ? (
                        <a href={item.href} className="contact-hero-glass-link">
                          {item.text}
                        </a>
                      ) : (
                        <span className="contact-hero-glass-text">
                          {item.text}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Floating Service Cards */}
            <div className="contact-hero-services">
              {SERVICE_CARDS.map((service, idx) => {
                const Icon = service.icon;
                return (
                  <button
                    key={service.label}
                    type="button"
                    className="contact-hero-service-card"
                    style={{ "--card-index": idx }}
                    onClick={scrollToServices}
                  >
                    <span className="contact-hero-service-icon">
                      <Icon />
                    </span>
                    <span className="contact-hero-service-label">
                      {service.label}
                    </span>
                    <FaChevronRight className="contact-hero-service-chevron" />
                  </button>
                );
              })}
            </div>

            {/* Minimal Desk Setup: Plant, Branded Mug & Laptop */}
            <div className="contact-hero-desk-scene" aria-hidden="true">
              <div className="contact-hero-desk-items">
                {/* Potted Plant */}
                <div className="contact-hero-plant">
                  <svg viewBox="0 0 90 100" fill="none">
                    <defs>
                      <linearGradient id="ch-leaf-l" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.65" />
                        <stop offset="100%" stopColor="#1e3a5f" />
                      </linearGradient>
                      <linearGradient id="ch-leaf-r" x1="100%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#a855f7" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#172554" />
                      </linearGradient>
                      <linearGradient id="ch-pot" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#334155" />
                        <stop offset="55%" stopColor="#475569" />
                        <stop offset="100%" stopColor="#1e293b" />
                      </linearGradient>
                    </defs>
                    {/* Leaves */}
                    <path d="M45 58 C34 42, 12 36, 8 22 C24 22, 40 34, 45 58 Z" fill="url(#ch-leaf-l)" />
                    <path d="M45 58 C38 35, 28 16, 36 4 C46 16, 48 38, 45 58 Z" fill="url(#ch-leaf-l)" />
                    <path d="M45 58 C56 40, 76 32, 82 18 C64 20, 50 35, 45 58 Z" fill="url(#ch-leaf-r)" />
                    <path d="M45 58 C52 34, 62 18, 56 6 C46 18, 44 38, 45 58 Z" fill="url(#ch-leaf-r)" />
                    <path d="M45 58 C28 52, 14 54, 10 44 C24 42, 36 48, 45 58 Z" fill="url(#ch-leaf-l)" opacity="0.8" />
                    <path d="M45 58 C62 50, 76 52, 80 42 C66 40, 54 46, 45 58 Z" fill="url(#ch-leaf-r)" opacity="0.8" />
                    {/* Ceramic Pot */}
                    <path d="M24 58 L66 58 L61 92 C60 95, 30 95, 29 92 Z" fill="url(#ch-pot)" />
                    <ellipse cx="45" cy="58" rx="21" ry="4" fill="#1e293b" stroke="#64748b" strokeOpacity="0.45" />
                  </svg>
                </div>

                {/* Branded Coffee Mug */}
                <div className="contact-hero-mug">
                  <div className="contact-hero-mug-handle" />
                  <div className="contact-hero-mug-body">
                    <div className="contact-hero-mug-rim" />
                    <img
                      src={logo}
                      alt=""
                      className="contact-hero-mug-logo"
                    />
                  </div>
                </div>

                {/* Open Laptop Displaying Code */}
                <div className="contact-hero-laptop">
                  <div className="contact-hero-laptop-screen">
                    <div className="contact-hero-laptop-topbar">
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="contact-hero-laptop-code">
                      <div className="contact-hero-code-symbol">&lt;/&gt;</div>
                      <div className="contact-hero-code-lines">
                        <span style={{ width: "68%" }} />
                        <span style={{ width: "86%" }} />
                        <span style={{ width: "54%" }} />
                        <span style={{ width: "78%" }} />
                        <span style={{ width: "42%" }} />
                      </div>
                    </div>
                  </div>
                  <div className="contact-hero-laptop-base" />
                </div>

                {/* Wireless Mouse */}
                <div className="contact-hero-mouse" />
              </div>

              {/* Sleek Desk Surface */}
              <div className="contact-hero-desk-surface">
                <div className="contact-hero-desk-edge" />
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default ContactHero;
