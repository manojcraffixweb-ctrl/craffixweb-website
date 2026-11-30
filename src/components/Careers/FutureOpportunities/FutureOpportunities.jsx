import "./FutureOpportunities.css";
import { motion } from "framer-motion";
import { FiMapPin, FiLayers } from "react-icons/fi";
import TalentNetwork from "../TalentNetwork/TalentNetwork";

function FutureOpportunities() {
  return (
    <section className="future-opportunities" id="openings">
      <div className="fo-ambient-glow" aria-hidden="true" />

      <div className="fo-container">
        <motion.div
          className="fo-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="fo-eyebrow">FUTURE OPPORTUNITIES</span>
          <h2>We&apos;re Growing, and We&apos;d Love to Connect</h2>
          <p>
            We don&apos;t have active openings at the moment, but we&apos;re
            always interested in meeting talented individuals who share our
            passion for technology and innovation.
          </p>
        </motion.div>

        <motion.div
          className="fo-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08 }}
        >
          {/* Subtle Professional Visual Illustration */}
          <div className="fo-illustration" aria-hidden="true">
            <svg
              viewBox="0 0 220 180"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="fo-illustration-svg"
            >
              <defs>
                <radialGradient id="foCoreGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.32" />
                  <stop offset="60%" stopColor="#3B82F6" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="foRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.65" />
                  <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.5" />
                </linearGradient>
                <linearGradient id="foNodeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#22D3EE" />
                  <stop offset="100%" stopColor="#2563EB" />
                </linearGradient>
              </defs>

              <circle cx="110" cy="90" r="76" fill="url(#foCoreGlow)" />

              {/* Concentric Orbit Rings */}
              <circle
                cx="110"
                cy="90"
                r="66"
                stroke="url(#foRingGrad)"
                strokeWidth="1"
                strokeDasharray="4 5"
              />
              <circle
                cx="110"
                cy="90"
                r="44"
                stroke="rgba(56, 189, 248, 0.35)"
                strokeWidth="1.2"
              />
              <circle
                cx="110"
                cy="90"
                r="22"
                fill="rgba(15, 23, 42, 0.9)"
                stroke="url(#foNodeGrad)"
                strokeWidth="1.5"
              />

              {/* Connecting Lines */}
              <path
                d="M110 68 L110 24 M130 98 L168 122 M90 98 L52 122 M127 74 L158 48 M93 74 L62 48"
                stroke="rgba(56, 189, 248, 0.25)"
                strokeWidth="1"
              />

              {/* Central Spark */}
              <path
                d="M110 80 L112.8 87.2 L120 90 L112.8 92.8 L110 100 L107.2 92.8 L100 90 L107.2 87.2 Z"
                fill="#38BDF8"
              />

              {/* Talent Network Nodes */}
              <circle cx="110" cy="24" r="5" fill="#22D3EE" />
              <circle cx="158" cy="48" r="4" fill="#3B82F6" />
              <circle cx="62" cy="48" r="4" fill="#8B5CF6" />
              <circle cx="168" cy="122" r="4.5" fill="#22D3EE" />
              <circle cx="52" cy="122" r="4.5" fill="#3B82F6" />
            </svg>
          </div>

          {/* Compact Information Content */}
          <div className="fo-info">
            <div className="fo-info-badge">TALENT NETWORK OPEN</div>
            <h3>Connect for Upcoming Roles</h3>
            <p className="fo-info-text">
              Share your profile with our recruitment team so we can reach out
              when a role matching your skills opens up.
            </p>

            <div className="fo-meta-grid">
              <div className="fo-meta-item">
                <span className="fo-meta-icon" aria-hidden="true">
                  <FiMapPin />
                </span>
                <div>
                  <span className="fo-meta-label">Location</span>
                  <strong className="fo-meta-value">Coimbatore, India</strong>
                </div>
              </div>

              <div className="fo-meta-item">
                <span className="fo-meta-icon" aria-hidden="true">
                  <FiLayers />
                </span>
                <div>
                  <span className="fo-meta-label">Work Arrangement</span>
                  <strong className="fo-meta-value">On-site</strong>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Career Application Form directly underneath the card */}
        <div className="fo-application-wrap">
          <TalentNetwork />
        </div>
      </div>
    </section>
  );
}

export default FutureOpportunities;
