import { useEffect, useRef, useState } from "react";
import "./WhyChooseBusiness.css";
import businessData from "./businessData";
import { motion, useInView } from "framer-motion";
import {
  FaRocket,
  FaCode,
  FaChartBar,
  FaUsers,
  FaChartLine,
} from "react-icons/fa";

const orbitBadges = [
  { label: "Build", icon: FaRocket, posClass: "wcu-badge--tl", accent: "#38BDF8" },
  { label: "Innovate", icon: FaCode, posClass: "wcu-badge--tr", accent: "#A855F7" },
  { label: "Scale", icon: FaChartBar, posClass: "wcu-badge--bl", accent: "#3B82F6" },
  { label: "Support", icon: FaUsers, posClass: "wcu-badge--br", accent: "#8B5CF6" },
];

const stripStats = [
  { target: 15, suffix: "+", label: "Projects Delivered", accent: "#38BDF8" },
  { target: 7, suffix: "+", label: "Digital Services", accent: "#A855F7" },
  { target: 20, suffix: "+", label: "Technologies", accent: "#8B5CF6" },
  { target: 100, suffix: "%", label: "Client Satisfaction", accent: "#38BDF8" },
];

function CountUpValue({ target, suffix, inView }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setValue(target);
      return;
    }

    let frameId;
    const duration = 1200;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target]);

  return (
    <>
      {value}
      {suffix}
    </>
  );
}

function WhyChooseBusiness() {
  const stripRef = useRef(null);
  const stripInView = useInView(stripRef, { once: true, amount: 0.25 });

  return (
    <section className="business-section">
      {/* Background Waves & Ambient Glows */}
      <div className="wcu-bg" aria-hidden="true">
        <div className="wcu-glow wcu-glow-tl"></div>
        <div className="wcu-glow wcu-glow-tr"></div>
        <div className="wcu-glow wcu-glow-bottom"></div>

        <svg className="wcu-wave wcu-wave-tl" viewBox="0 0 420 180" fill="none">
          <path
            d="M-20,145 C90,105 160,30 300,8"
            stroke="rgba(56, 189, 248, 0.38)"
            strokeWidth="1.5"
            strokeDasharray="3 6"
          />
          <path
            d="M-20,170 C110,125 185,55 340,22"
            stroke="rgba(59, 130, 246, 0.25)"
            strokeWidth="1.2"
            strokeDasharray="2 5"
          />
        </svg>

        <svg className="wcu-wave wcu-wave-tr" viewBox="0 0 420 180" fill="none">
          <path
            d="M440,145 C330,105 260,30 120,8"
            stroke="rgba(168, 85, 247, 0.38)"
            strokeWidth="1.5"
            strokeDasharray="3 6"
          />
        </svg>

        <svg
          className="wcu-wave wcu-wave-bottom"
          viewBox="0 0 1440 130"
          preserveAspectRatio="none"
        >
          <path
            d="M0,90 C280,25 560,125 840,70 C1100,20 1290,95 1440,55 L1440,130 L0,130 Z"
            fill="url(#wcuBottomGrad)"
          />
          <defs>
            <linearGradient id="wcuBottomGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(56, 189, 248, 0.12)" />
              <stop offset="50%" stopColor="rgba(59, 130, 246, 0.08)" />
              <stop offset="100%" stopColor="rgba(168, 85, 247, 0.14)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="wcu-container">
        {/* Header */}
        <motion.div
          className="wcu-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="wcu-eyebrow">
            <span className="wcu-eyebrow-line" aria-hidden="true"></span>
            <span className="wcu-eyebrow-pill">WHY CHOOSE US</span>
            <span className="wcu-eyebrow-line" aria-hidden="true"></span>
          </div>

          <h2>
            Why Businesses Choose
            <br />
            <span className="wcu-brand-gradient">CraffixWeb</span>
          </h2>

          <p>
            We combine innovation, engineering excellence, and customer-first
            thinking to deliver software that drives measurable business growth.
          </p>
        </motion.div>

        {/* Main Two-Column Composition */}
        <div className="wcu-main">
          {/* LEFT SIDE: 3D CW Emblem + Orbital Path + 4 Floating Badges */}
          <div className="wcu-left-emblem">
            <div className="wcu-emblem-stage">
              {/* Circular Orbital Connecting Path & Travelling Light Particles */}
              <svg
                className="wcu-orbit-svg"
                viewBox="0 0 380 380"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="wcuOrbitGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="50%" stopColor="#6366F1" />
                    <stop offset="100%" stopColor="#A855F7" />
                  </linearGradient>
                  <filter id="wcuDotGlow" x="-60%" y="-60%" width="220%" height="220%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <circle
                  cx="190"
                  cy="190"
                  r="142"
                  stroke="url(#wcuOrbitGrad)"
                  strokeWidth="1.4"
                  strokeOpacity="0.55"
                  strokeDasharray="5 6"
                />
                <circle
                  cx="190"
                  cy="190"
                  r="116"
                  stroke="rgba(56, 189, 248, 0.25)"
                  strokeWidth="1"
                />

                {/* Travelling Particles */}
                <circle r="4" fill="#7DD3FC" filter="url(#wcuDotGlow)">
                  <animateMotion
                    dur="7s"
                    repeatCount="indefinite"
                    path="M190,48 A142,142 0 1,1 189.9,48 Z"
                  />
                </circle>
                <circle r="3.5" fill="#C084FC" filter="url(#wcuDotGlow)">
                  <animateMotion
                    dur="7s"
                    begin="3.5s"
                    repeatCount="indefinite"
                    path="M190,48 A142,142 0 1,1 189.9,48 Z"
                  />
                </circle>
              </svg>

              {/* Four Floating Feature Badges */}
              {orbitBadges.map((badge, idx) => {
                const BadgeIcon = badge.icon;
                return (
                  <div
                    key={badge.label}
                    className={`wcu-orbit-badge ${badge.posClass}`}
                    style={{
                      "--b-accent": badge.accent,
                      animationDelay: `${idx * 0.6}s`,
                    }}
                  >
                    <span className="wcu-orbit-badge-icon">
                      <BadgeIcon />
                    </span>
                    <span className="wcu-orbit-badge-label">{badge.label}</span>
                  </div>
                );
              })}

              {/* 3D Isometric Glass CW Cube */}
              <div className="wcu-cube-float">
                <div className="wcu-iso-cube" aria-label="CraffixWeb 3D Emblem">
                  <div className="wcu-iso-top">
                    <span className="wcu-iso-cw">
                      <strong>C</strong>
                      <span>W</span>
                    </span>
                  </div>
                  <div className="wcu-iso-left"></div>
                  <div className="wcu-iso-right"></div>
                </div>
              </div>

              {/* Layered Glowing Platform */}
              <div className="wcu-platform" aria-hidden="true">
                <div className="wcu-platform-tier wcu-platform-tier-1"></div>
                <div className="wcu-platform-tier wcu-platform-tier-2"></div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Five Horizontal Feature Cards */}
          <div className="wcu-right-cards">
            {businessData.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.id}
                  className="wcu-feature-card"
                  style={{
                    "--f-accent": item.accent,
                    "--f-soft": item.accentSoft,
                  }}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                >
                  <div className="wcu-feature-icon">
                    <Icon />
                  </div>
                  <div className="wcu-feature-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Bottom Statistics Strip */}
        <motion.div
          ref={stripRef}
          className="wcu-stats-strip"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <div className="wcu-stats-items">
            {stripStats.map((stat, idx) => (
              <div
                key={stat.label}
                className="wcu-strip-stat"
                style={{ "--s-accent": stat.accent }}
              >
                <div className="wcu-strip-value">
                  <CountUpValue
                    target={stat.target}
                    suffix={stat.suffix}
                    inView={stripInView}
                  />
                </div>
                <span className="wcu-strip-label">{stat.label}</span>
                {idx < stripStats.length - 1 && (
                  <span className="wcu-strip-divider" aria-hidden="true"></span>
                )}
              </div>
            ))}
          </div>

          <div className="wcu-strip-banner">
            <span className="wcu-banner-icon" aria-hidden="true">
              <FaChartLine />
            </span>
            <span className="wcu-banner-text">
              Technology That{" "}
              <br />
              Builds Businesses
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default WhyChooseBusiness;
