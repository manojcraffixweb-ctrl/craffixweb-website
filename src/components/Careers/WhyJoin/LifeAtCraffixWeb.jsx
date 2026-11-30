import "./LifeAtCraffixWeb.css";
import { motion } from "framer-motion";
import { FiCode, FiUsers, FiArrowUpRight, FiArrowRight } from "react-icons/fi";
import { FaGraduationCap, FaSeedling, FaChartBar } from "react-icons/fa";
import cwLogo from "../../../assets/logos/CraffixWeb-Logo.png";

const values = [
  {
    icon: FiCode,
    title: "Real Client Projects",
    text: "Build production-ready solutions that create real business impact.",
    accent: "#22D3EE",
    accentSoft: "rgba(34, 211, 238, 0.16)",
  },
  {
    icon: FaGraduationCap,
    title: "Continuous Learning",
    text: "Learn modern technologies, AI, cloud, and full-stack development.",
    accent: "#38BDF8",
    accentSoft: "rgba(56, 189, 248, 0.16)",
  },
  {
    icon: FiUsers,
    title: "Collaborative Culture",
    text: "Work closely with designers, developers, and founders.",
    accent: "#6366F1",
    accentSoft: "rgba(99, 102, 241, 0.16)",
  },
  {
    icon: FaSeedling,
    title: "Friendly Environment",
    text: "A positive workplace where ideas are always welcome.",
    accent: "#22D3EE",
    accentSoft: "rgba(34, 211, 238, 0.16)",
  },
];

const orbitIcons = [
  { icon: FaSeedling, posClass: "life-orb--bl", delay: "0s" },
  { icon: FaGraduationCap, posClass: "life-orb--tl", delay: "0.5s" },
  { icon: FiCode, posClass: "life-orb--top", delay: "1s" },
  { icon: FiUsers, posClass: "life-orb--tr", delay: "1.5s" },
  { icon: FaChartBar, posClass: "life-orb--br", delay: "2s" },
];

function LifeAtCraffixWeb() {
  const scrollToSection = (selector) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="life-section">
      {/* Subtle Background Waves & Ambient Glows */}
      <div className="life-bg" aria-hidden="true">
        <div className="life-glow life-glow-left"></div>
        <div className="life-glow life-glow-right"></div>

        <svg className="life-wave life-wave-tr" viewBox="0 0 420 190" fill="none">
          <path
            d="M440,155 C320,115 240,35 90,8"
            stroke="rgba(56, 189, 248, 0.35)"
            strokeWidth="1.4"
            strokeDasharray="3 6"
          />
        </svg>

        <svg
          className="life-wave life-wave-bottom"
          viewBox="0 0 1440 130"
          preserveAspectRatio="none"
        >
          <path
            d="M0,95 C260,30 560,125 880,72 C1140,28 1310,95 1440,58 L1440,130 L0,130 Z"
            fill="url(#lifeBottomGrad)"
          />
          <path
            d="M0,104 C260,42 560,132 880,82 C1140,38 1310,104 1440,68"
            fill="none"
            stroke="rgba(34, 211, 238, 0.35)"
            strokeWidth="1.5"
          />
          <defs>
            <linearGradient id="lifeBottomGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(34, 211, 238, 0.1)" />
              <stop offset="50%" stopColor="rgba(59, 130, 246, 0.08)" />
              <stop offset="100%" stopColor="rgba(99, 102, 241, 0.12)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="life-container">
        {/* Top Two-Column Composition */}
        <div className="life-wrapper">
          {/* LEFT SIDE – CONTENT */}
          <motion.div
            className="life-left"
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
          >
            <div className="life-eyebrow">
              <span>LIFE AT CRAFFIXWEB</span>
              <span className="life-eyebrow-line" aria-hidden="true"></span>
            </div>

            <h2>
              Where Innovation
              <br />
              Meets{" "}
              <span className="life-opp-gradient">
                Opportunity
                <svg
                  className="life-opp-swoosh"
                  viewBox="0 0 260 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 10.5C78 3 182 2.5 256 8.5"
                    stroke="url(#lifeSwooshGrad)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="lifeSwooshGrad" x1="0" y1="0" x2="260" y2="0" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#22D3EE" />
                      <stop offset="1" stopColor="#3B82F6" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h2>

            <p className="life-desc">
              We believe the best products are built by passionate people who
              enjoy learning, collaborating and solving meaningful challenges.
            </p>

            <div className="life-buttons">
              <button
                type="button"
                className="life-btn-primary"
                onClick={() => scrollToSection(".opportunities-section, .future-opportunities")}
              >
                <span>Explore Openings</span>
                <FiArrowUpRight className="life-btn-icon" />
              </button>

              <button
                type="button"
                className="life-btn-secondary"
                onClick={() => scrollToSection(".talent-network, .talent-section")}
              >
                <span>Join Our Team</span>
                <FiArrowRight className="life-btn-icon" />
              </button>
            </div>
          </motion.div>

          {/* RIGHT SIDE – 3D LAPTOP SHOWCASE */}
          <motion.div
            className="life-right"
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="life-laptop-stage">
              {/* Orbital Connecting Ring */}
              <svg
                className="life-orbit-svg"
                viewBox="0 0 440 360"
                fill="none"
                aria-hidden="true"
              >
                <ellipse
                  cx="220"
                  cy="178"
                  rx="178"
                  ry="136"
                  stroke="rgba(56, 189, 248, 0.28)"
                  strokeWidth="1.2"
                  strokeDasharray="5 6"
                />
              </svg>

              {/* Floating Tech Icons Around Laptop */}
              {orbitIcons.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className={`life-orb-icon ${item.posClass}`}
                    style={{ animationDelay: item.delay }}
                    aria-hidden="true"
                  >
                    <Icon />
                  </div>
                );
              })}

              {/* 3D Floating Laptop with New CW Logo Only */}
              <div className="life-laptop-float">
                <div className="life-laptop-lid">
                  <div className="life-laptop-screen">
                    <img
                      src={cwLogo}
                      alt="CraffixWeb CW Logo"
                      className="life-laptop-logo"
                    />
                  </div>
                </div>
                <div className="life-laptop-base" aria-hidden="true">
                  <div className="life-laptop-keyboard"></div>
                  <div className="life-laptop-trackpad"></div>
                </div>
              </div>

              {/* Glowing Circular Platform */}
              <div className="life-platform" aria-hidden="true">
                <span className="life-platform-ring life-platform-ring-outer"></span>
                <span className="life-platform-ring life-platform-ring-inner"></span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Four Equal-Sized Feature Cards */}
        <div className="life-cards-wrap">
          <div className="life-cards-grid">
            {values.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  className="life-feature-card"
                  key={item.title}
                  style={{
                    "--lc-accent": item.accent,
                    "--lc-soft": item.accentSoft,
                  }}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                >
                  <div className="life-card-icon">
                    <Icon />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <span className="life-card-node" aria-hidden="true"></span>
                </motion.article>
              );
            })}
          </div>
          <div className="life-cards-connector" aria-hidden="true"></div>
        </div>
      </div>
    </section>
  );
}

export default LifeAtCraffixWeb;
