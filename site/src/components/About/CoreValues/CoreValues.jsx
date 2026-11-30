import {
  FaShieldAlt,
  FaAward,
  FaHandshake,
  FaLightbulb,
  FaUsers,
  FaChartLine,
} from "react-icons/fa";
import { motion } from "framer-motion";
import "./CoreValues.css";

const leftValues = [
  {
    id: 1,
    icon: FaShieldAlt,
    title: "Integrity",
    description:
      "We believe in transparency, honesty, and building long-term client relationships.",
    accent: "#38BDF8",
    accentSoft: "rgba(56, 189, 248, 0.18)",
    offsetClass: "cv-card-inner",
  },
  {
    id: 2,
    icon: FaAward,
    title: "Quality",
    description:
      "Every project is developed with attention to detail and high engineering standards.",
    accent: "#3B82F6",
    accentSoft: "rgba(59, 130, 246, 0.18)",
    offsetClass: "cv-card-outer-left",
  },
  {
    id: 3,
    icon: FaHandshake,
    title: "Trust",
    description:
      "Our clients trust us to deliver secure, scalable, and reliable software solutions.",
    accent: "#A855F7",
    accentSoft: "rgba(168, 85, 247, 0.18)",
    offsetClass: "cv-card-inner",
  },
];

const rightValues = [
  {
    id: 4,
    icon: FaLightbulb,
    title: "Innovation",
    description:
      "We embrace modern technologies and creative thinking to solve business challenges.",
    accent: "#A855F7",
    accentSoft: "rgba(168, 85, 247, 0.18)",
    offsetClass: "cv-card-inner",
  },
  {
    id: 5,
    icon: FaUsers,
    title: "Collaboration",
    description:
      "Great solutions are built through teamwork and close client collaboration.",
    accent: "#38BDF8",
    accentSoft: "rgba(56, 189, 248, 0.18)",
    offsetClass: "cv-card-outer-right",
  },
  {
    id: 6,
    icon: FaChartLine,
    title: "Growth",
    description:
      "We continuously learn, improve, and help our clients grow through technology.",
    accent: "#3B82F6",
    accentSoft: "rgba(59, 130, 246, 0.18)",
    offsetClass: "cv-card-inner",
  },
];

const orbitPaths = [
  "M375,92 C445,92 495,165 538,225",
  "M315,270 C395,270 460,270 515,270",
  "M375,448 C445,448 495,375 538,315",
  "M825,92 C755,92 705,165 662,225",
  "M885,270 C805,270 740,270 685,270",
  "M825,448 C755,448 705,375 662,315",
];

function ValueCard({ item, index, side }) {
  const Icon = item.icon;
  const xStart = side === "left" ? -36 : 36;

  return (
    <motion.article
      className={`cv-card cv-card--${side} ${item.offsetClass}`}
      style={{
        "--cv-accent": item.accent,
        "--cv-soft": item.accentSoft,
      }}
      initial={{ opacity: 0, x: xStart }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <div className="cv-card-border-glow" aria-hidden="true"></div>
      <div className="cv-card-icon">
        <Icon />
      </div>
      <div className="cv-card-body">
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
    </motion.article>
  );
}

function CoreValues() {
  const allMobileValues = [...leftValues, ...rightValues];

  return (
    <section className="values-section">
      {/* Background Ambient Glows & Flowing Waves */}
      <div className="cv-bg" aria-hidden="true">
        <div className="cv-glow cv-glow-tl"></div>
        <div className="cv-glow cv-glow-tr"></div>
        <div className="cv-glow cv-glow-bl"></div>
        <div className="cv-glow cv-glow-br"></div>

        {/* Upper-left dotted wave */}
        <svg className="cv-wave cv-wave-tl" viewBox="0 0 500 220" fill="none">
          <path
            d="M-20,170 C110,120 180,40 340,10"
            stroke="rgba(56, 189, 248, 0.35)"
            strokeWidth="1.5"
            strokeDasharray="3 6"
          />
          <path
            d="M-20,195 C130,145 210,65 380,25"
            stroke="rgba(59, 130, 246, 0.25)"
            strokeWidth="1.2"
            strokeDasharray="2 5"
          />
          <path
            d="M-20,215 C150,165 230,90 420,40"
            stroke="rgba(139, 92, 246, 0.2)"
            strokeWidth="1"
            strokeDasharray="2 6"
          />
        </svg>

        {/* Bottom flowing waves */}
        <svg
          className="cv-wave cv-wave-bottom"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
        >
          <path
            d="M0,120 C240,40 520,150 780,100 C1040,50 1260,130 1440,70 L1440,160 L0,160 Z"
            fill="url(#cvBottomWave)"
          />
          <path
            d="M0,135 C280,70 540,155 820,115 C1090,75 1280,140 1440,95"
            stroke="rgba(56, 189, 248, 0.3)"
            strokeWidth="1.5"
            strokeDasharray="3 6"
            fill="none"
          />
          <defs>
            <linearGradient id="cvBottomWave" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(139, 92, 246, 0.14)" />
              <stop offset="50%" stopColor="rgba(59, 130, 246, 0.08)" />
              <stop offset="100%" stopColor="rgba(56, 189, 248, 0.16)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="cv-container">
        {/* Header */}
        <motion.div
          className="cv-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <div className="cv-eyebrow">
            <span className="cv-eyebrow-line" aria-hidden="true"></span>
            <span className="cv-eyebrow-pill">OUR CORE VALUES</span>
            <span className="cv-eyebrow-line" aria-hidden="true"></span>
          </div>

          <h2>
            The Values That Shape Every
            <br />
            <span className="cv-title-gradient">
              Digital Experience
              <svg
                className="cv-title-swoosh"
                viewBox="0 0 320 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 10.5C95 3 225 2.5 316 8.5"
                  stroke="url(#cvSwoosh)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="cvSwoosh" x1="0" y1="0" x2="320" y2="0" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#38BDF8" />
                    <stop offset="0.55" stopColor="#3B82F6" />
                    <stop offset="1" stopColor="#A855F7" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h2>

          <p>
            Everything we create is driven by innovation, transparency, quality
            and a passion for helping businesses succeed.
          </p>
        </motion.div>

        {/* Desktop & Tablet Three-Zone Orbital Stage */}
        <div className="cv-orbital-stage">
          {/* Orbital Connecting SVG System */}
          <svg
            className="cv-orbit-svg"
            viewBox="0 0 1200 540"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="cvOrbitGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="50%" stopColor="#6366F1" />
                <stop offset="100%" stopColor="#A855F7" />
              </linearGradient>
              <filter id="cvParticleGlow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Outer & Inner Dashed Orbital Rings */}
            <ellipse
              cx="600"
              cy="270"
              rx="235"
              ry="188"
              fill="none"
              stroke="rgba(96, 165, 250, 0.28)"
              strokeWidth="1.3"
              strokeDasharray="5 7"
            />
            <ellipse
              cx="600"
              cy="270"
              rx="185"
              ry="146"
              fill="none"
              stroke="rgba(168, 85, 247, 0.25)"
              strokeWidth="1.2"
              strokeDasharray="4 6"
            />

            {/* Connecting Curved Paths + Moving Light Particles */}
            {orbitPaths.map((d, i) => (
              <g key={i}>
                <path
                  d={d}
                  fill="none"
                  stroke="url(#cvOrbitGrad)"
                  strokeWidth="1.4"
                  strokeOpacity="0.55"
                  strokeDasharray="4 5"
                />
                <circle r="3.5" fill="#7DD3FC" filter="url(#cvParticleGlow)">
                  <animateMotion
                    dur={`${3.2 + (i % 3) * 0.6}s`}
                    begin={`${i * 0.45}s`}
                    repeatCount="indefinite"
                    path={d}
                  />
                </circle>
              </g>
            ))}

            {/* Glowing Connection Nodes */}
            <circle cx="430" cy="116" r="4.5" fill="#38BDF8" filter="url(#cvParticleGlow)" />
            <circle cx="385" cy="270" r="4.5" fill="#38BDF8" filter="url(#cvParticleGlow)" />
            <circle cx="430" cy="424" r="4.5" fill="#A855F7" filter="url(#cvParticleGlow)" />
            <circle cx="770" cy="116" r="4.5" fill="#A855F7" filter="url(#cvParticleGlow)" />
            <circle cx="815" cy="270" r="4.5" fill="#38BDF8" filter="url(#cvParticleGlow)" />
            <circle cx="770" cy="424" r="4.5" fill="#3B82F6" filter="url(#cvParticleGlow)" />
          </svg>

          {/* Left Column (3 Cards) */}
          <div className="cv-col cv-col-left">
            {leftValues.map((item, idx) => (
              <ValueCard key={item.id} item={item} index={idx} side="left" />
            ))}
          </div>

          {/* Center Circular CW Brand Hub */}
          <div className="cv-center-emblem">
            <div className="cv-hub-stage">
              <div className="cv-hub-ring cv-hub-ring-dashed" aria-hidden="true"></div>
              <div className="cv-hub-ring cv-hub-ring-outer" aria-hidden="true"></div>

              <div className="cv-hub-float">
                <div className="cv-hub-orb" aria-label="CraffixWeb Brand Hub">
                  <div className="cv-hub-orb-inner">
                    <span className="cv-hub-reflection" aria-hidden="true"></span>
                    <div className="cv-hub-cw">
                      <span className="cv-cw-c">C</span>
                      <span className="cv-cw-w">W</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="cv-pedestal" aria-hidden="true">
                <span className="cv-pedestal-outer"></span>
                <span className="cv-pedestal-inner"></span>
              </div>
            </div>
          </div>

          {/* Right Column (3 Cards) */}
          <div className="cv-col cv-col-right">
            {rightValues.map((item, idx) => (
              <ValueCard key={item.id} item={item} index={idx} side="right" />
            ))}
          </div>
        </div>

        {/* Mobile Vertical Layout */}
        <div className="cv-mobile-stack">
          <div className="cv-mobile-emblem-wrap">
            <div className="cv-hub-stage cv-hub-stage--mobile">
              <div className="cv-hub-ring cv-hub-ring-dashed" aria-hidden="true"></div>
              <div className="cv-hub-ring cv-hub-ring-outer" aria-hidden="true"></div>
              <div className="cv-hub-float">
                <div className="cv-hub-orb">
                  <div className="cv-hub-orb-inner">
                    <span className="cv-hub-reflection" aria-hidden="true"></span>
                    <div className="cv-hub-cw">
                      <span className="cv-cw-c">C</span>
                      <span className="cv-cw-w">W</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="cv-pedestal" aria-hidden="true">
                <span className="cv-pedestal-outer"></span>
                <span className="cv-pedestal-inner"></span>
              </div>
            </div>
          </div>

          <div className="cv-mobile-timeline">
            <div className="cv-mobile-line" aria-hidden="true">
              <span className="cv-mobile-particle"></span>
            </div>
            {allMobileValues.map((item, idx) => (
              <ValueCard key={item.id} item={item} index={idx} side="mobile" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CoreValues;
