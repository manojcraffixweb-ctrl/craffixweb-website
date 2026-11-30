import React from "react";
import "./Journey.css";
import { motion } from "framer-motion";
import { FaRocket, FaChartLine, FaGlobe } from "react-icons/fa";
import { FiChevronsRight } from "react-icons/fi";

const milestones = [
  {
    id: 1,
    year: "2025",
    title: "CraffixWeb Was Founded",
    description:
      "Started with a vision to build modern websites, enterprise software and digital products for businesses.",
    icon: FaRocket,
    themeClass: "journey-card--cyan",
    accent: "#38BDF8",
    accentGlow: "rgba(56, 189, 248, 0.35)",
  },
  {
    id: 2,
    year: "Present",
    title: "Growing Every Day",
    description:
      "Delivering websites, AI solutions, ERP systems and scalable business applications using the latest technologies.",
    icon: FaChartLine,
    themeClass: "journey-card--purple",
    accent: "#A855F7",
    accentGlow: "rgba(168, 85, 247, 0.35)",
  },
  {
    id: 3,
    year: "Future",
    title: "Global Expansion",
    description:
      "Becoming a trusted technology partner by delivering world-class digital transformation solutions.",
    icon: FaGlobe,
    themeClass: "journey-card--blue",
    accent: "#3B82F6",
    accentGlow: "rgba(59, 130, 246, 0.35)",
  },
];

function Journey() {
  return (
    <section className="journey-section">
      {/* Futuristic Background Waves & Bottom Horizon Glow */}
      <div className="journey-bg" aria-hidden="true">
        <div className="journey-glow journey-glow-left"></div>
        <div className="journey-glow journey-glow-right"></div>

        {/* Upper-left dotted wave */}
        <svg className="journey-wave journey-wave-tl" viewBox="0 0 460 200" fill="none">
          <path
            d="M-20,160 C100,115 170,35 320,10"
            stroke="rgba(56, 189, 248, 0.42)"
            strokeWidth="1.5"
            strokeDasharray="3 6"
          />
          <path
            d="M-20,185 C120,140 200,60 360,25"
            stroke="rgba(59, 130, 246, 0.25)"
            strokeWidth="1.2"
            strokeDasharray="2 5"
          />
        </svg>

        {/* Bottom left & right waves + subtle center horizon arc */}
        <svg
          className="journey-wave journey-wave-bottom"
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
        >
          <path
            d="M0,110 C210,30 390,155 610,125 C700,112 740,112 830,125 C1050,155 1230,30 1440,110 L1440,180 L0,180 Z"
            fill="url(#journeyBottomGrad)"
          />
          <path
            d="M0,122 C210,45 390,165 620,132"
            stroke="rgba(56, 189, 248, 0.4)"
            strokeWidth="1.5"
            strokeDasharray="3 6"
            fill="none"
          />
          <path
            d="M820,132 C1050,165 1230,45 1440,122"
            stroke="rgba(168, 85, 247, 0.4)"
            strokeWidth="1.5"
            strokeDasharray="3 6"
            fill="none"
          />
          <path
            d="M470,180 A260,110 0 0,1 970,180"
            fill="url(#journeyGlobeGrad)"
            stroke="rgba(96, 165, 250, 0.45)"
            strokeWidth="1.5"
          />
          <defs>
            <linearGradient id="journeyBottomGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(56, 189, 248, 0.14)" />
              <stop offset="50%" stopColor="rgba(59, 130, 246, 0.05)" />
              <stop offset="100%" stopColor="rgba(168, 85, 247, 0.16)" />
            </linearGradient>
            <linearGradient id="journeyGlobeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(56, 189, 248, 0.22)" />
              <stop offset="50%" stopColor="rgba(59, 130, 246, 0.28)" />
              <stop offset="100%" stopColor="rgba(168, 85, 247, 0.22)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="journey-container">
        {/* Header */}
        <motion.div
          className="journey-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="journey-eyebrow">
            <span className="journey-eyebrow-line" aria-hidden="true"></span>
            <span className="journey-eyebrow-pill">OUR JOURNEY</span>
            <span className="journey-eyebrow-line" aria-hidden="true"></span>
          </div>

          <h2>
            Every Milestone Brings Us
            <br />
            Closer to{" "}
            <span className="journey-kw-gradient">
              Excellence
              <svg
                className="journey-kw-swoosh"
                viewBox="0 0 220 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 10.5C68 3 152 2.5 216 8.5"
                  stroke="url(#journeySwoosh)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="journeySwoosh" x1="0" y1="0" x2="220" y2="0" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#38BDF8" />
                    <stop offset="1" stopColor="#A855F7" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h2>

          <p>
            Our journey is driven by innovation, continuous learning, and a
            passion for helping businesses succeed.
          </p>
        </motion.div>

        {/* Three Horizontal Milestone Cards + Connected Timeline */}
        <div className="journey-stage">
          <div className="journey-cards-row">
            {milestones.map((item, index) => {
              const Icon = item.icon;

              return (
                <React.Fragment key={item.id}>
                  <motion.article
                    className={`journey-card ${item.themeClass}`}
                    style={{
                      "--j-accent": item.accent,
                      "--j-glow": item.accentGlow,
                    }}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.55, delay: index * 0.14 }}
                  >
                    {/* Floating Icon Above Card */}
                    <div className="journey-floating-icon">
                      <Icon />
                    </div>

                    <div className="journey-card-inner">
                      <span className="journey-year-pill">{item.year}</span>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>

                    {/* Stem + Circular Milestone Indicator */}
                    <div className="journey-node-stem" aria-hidden="true">
                      <span className="journey-stem-line"></span>
                      <span className="journey-node-dot"></span>
                    </div>
                  </motion.article>

                  {index < milestones.length - 1 && (
                    <div className="journey-chevron" aria-hidden="true">
                      <FiChevronsRight />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Glowing Horizontal Timeline Bar */}
          <div className="journey-timeline-track" aria-hidden="true">
            <div className="journey-timeline-beam"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Journey;
