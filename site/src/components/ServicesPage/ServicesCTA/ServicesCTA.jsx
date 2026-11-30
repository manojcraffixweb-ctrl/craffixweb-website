import { motion } from "framer-motion";
import { FaArrowRight, FaWhatsapp, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import Container from "../../common/Container/Container";
import "./ServicesCTA.css";

function ServicesCTA() {
  return (
    <section className="services-cta-section" id="services-final-cta">
      <div className="scta-ambient-bg" aria-hidden="true" />

      <Container>
        <div className="scta-surface-card">
          <div className="scta-inner-glow" aria-hidden="true" />

          <div className="scta-two-col-grid">
            {/* LEFT SIDE: EYEBROW, HEADING, DESCRIPTION & CTAs */}
            <motion.div
              className="scta-left-col"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
            >
              <span className="scta-eyebrow">
                <span className="scta-eyebrow-dot" aria-hidden="true" />
                LET&apos;S BUILD SOMETHING AMAZING
              </span>

              <h2 className="scta-heading">
                Ready to Transform Your Business with{" "}
                <span className="scta-heading-accent">
                  Modern Digital Solutions?
                </span>
              </h2>

              <p className="scta-description">
                Whether you need a business website, enterprise software,
                AI-powered solution, or a custom application, our team is ready
                to bring your ideas to life.
              </p>

              {/* Primary + Secondary Contact Buttons */}
              <div className="scta-actions-stack">
                <a href="/contact" className="scta-primary-btn">
                  <span>Get Free Consultation</span>
                  <FaArrowRight className="scta-btn-arrow" />
                </a>

                <div className="scta-secondary-row">
                  <a
                    href="https://wa.me/919489019726"
                    target="_blank"
                    rel="noreferrer"
                    className="scta-secondary-pill whatsapp"
                  >
                    <FaWhatsapp />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href="tel:+919489019726"
                    className="scta-secondary-pill phone"
                  >
                    <FaPhoneAlt />
                    <span>Call</span>
                  </a>

                  <a
                    href="mailto:info.craffix@gmail.com"
                    className="scta-secondary-pill email"
                  >
                    <FaEnvelope />
                    <span>Email</span>
                  </a>
                </div>
              </div>
            </motion.div>

            {/* RIGHT SIDE: ABSTRACT 3D DIGITAL SPHERE & GEOMETRIC VISUAL */}
            <motion.div
              className="scta-right-col"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <motion.div
                className="scta-sphere-stage"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="sphere-soft-aura" aria-hidden="true" />

                <svg
                  className="scta-sphere-svg"
                  viewBox="0 0 320 320"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="sphereCoreGrad" cx="40%" cy="35%" r="60%">
                      <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
                      <stop offset="50%" stopColor="#2563EB" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#0B1120" stopOpacity="0.05" />
                    </radialGradient>
                    <linearGradient id="ringCyanBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.7" />
                      <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.6" />
                    </linearGradient>
                  </defs>

                  {/* Outer Tilted Orbital Rings */}
                  <g className="sphere-orbit-cw">
                    <circle
                      cx="160"
                      cy="160"
                      r="134"
                      stroke="rgba(56, 189, 248, 0.22)"
                      strokeWidth="1"
                      strokeDasharray="5 8"
                    />
                    <circle cx="160" cy="26" r="4" fill="#22D3EE" />
                    <circle cx="160" cy="294" r="3.5" fill="#8B5CF6" />
                  </g>

                  <g className="sphere-orbit-ccw">
                    <ellipse
                      cx="160"
                      cy="160"
                      rx="116"
                      ry="52"
                      transform="rotate(-24 160 160)"
                      stroke="url(#ringCyanBlue)"
                      strokeWidth="1.2"
                    />
                    <ellipse
                      cx="160"
                      cy="160"
                      rx="116"
                      ry="52"
                      transform="rotate(32 160 160)"
                      stroke="rgba(96, 165, 250, 0.3)"
                      strokeWidth="1"
                      strokeDasharray="3 5"
                    />
                  </g>

                  {/* Central 3D Sphere Wireframe */}
                  <circle
                    cx="160"
                    cy="160"
                    r="76"
                    fill="url(#sphereCoreGrad)"
                    stroke="rgba(56, 189, 248, 0.38)"
                    strokeWidth="1.25"
                  />
                  <ellipse
                    cx="160"
                    cy="160"
                    rx="76"
                    ry="28"
                    stroke="rgba(148, 163, 184, 0.25)"
                    strokeWidth="1"
                  />
                  <ellipse
                    cx="160"
                    cy="160"
                    rx="32"
                    ry="76"
                    stroke="rgba(56, 189, 248, 0.28)"
                    strokeWidth="1"
                  />

                  {/* Connected Network Nodes */}
                  <circle cx="105" cy="112" r="3.5" fill="#60A5FA" />
                  <circle cx="218" cy="126" r="4" fill="#22D3EE" />
                  <circle cx="198" cy="212" r="3.5" fill="#A78BFA" />
                  <circle cx="116" cy="198" r="3" fill="#38BDF8" />
                  <path
                    d="M105 112 L218 126 L198 212 L116 198 Z"
                    stroke="rgba(56, 189, 248, 0.22)"
                    strokeWidth="1"
                  />
                </svg>

                {/* Subtle Glass Geometric Accents */}
                <div className="scta-geo-chip geo-top" aria-hidden="true" />
                <div className="scta-geo-chip geo-bottom" aria-hidden="true" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ServicesCTA;
