import { useEffect, useRef, useState } from "react";
import {
  FaRocket,
  FaUsers,
  FaLightbulb,
  FaHandshake,
  FaLayerGroup,
  FaCode,
  FaAward,
} from "react-icons/fa";
import { motion, useInView } from "framer-motion";

import "./WhoWeAre.css";
import Container from "../../common/Container/Container";

const features = [
  {
    icon: <FaRocket />,
    title: "Innovation First",
    desc: "Building modern digital experiences using the latest technologies.",
    accent: "#38BDF8",
    accentSoft: "rgba(56, 189, 248, 0.16)",
  },
  {
    icon: <FaUsers />,
    title: "Customer Focus",
    desc: "Every solution is designed around your business objectives.",
    accent: "#A855F7",
    accentSoft: "rgba(168, 85, 247, 0.16)",
  },
  {
    icon: <FaLightbulb />,
    title: "Creative Thinking",
    desc: "Combining strategy, creativity and engineering excellence.",
    accent: "#3B82F6",
    accentSoft: "rgba(59, 130, 246, 0.16)",
  },
  {
    icon: <FaHandshake />,
    title: "Trusted Partnership",
    desc: "Long-term relationships through quality and transparency.",
    accent: "#8B5CF6",
    accentSoft: "rgba(139, 92, 246, 0.16)",
  },
];

const stats = [
  {
    icon: <FaLayerGroup />,
    target: 15,
    suffix: "+",
    label: "Projects",
    accent: "#38BDF8",
    accentSoft: "rgba(56, 189, 248, 0.14)",
  },
  {
    icon: <FaCode />,
    target: 20,
    suffix: "+",
    label: "Technologies",
    accent: "#3B82F6",
    accentSoft: "rgba(59, 130, 246, 0.14)",
  },
  {
    icon: <FaAward />,
    target: 100,
    suffix: "%",
    label: "Commitment",
    accent: "#A855F7",
    accentSoft: "rgba(168, 85, 247, 0.14)",
  },
];

function CountUpStat({ target, suffix, inView }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setCount(target);
      return;
    }

    let frameId;
    const duration = 1200;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target]);

  return (
    <>
      {count}
      {suffix}
    </>
  );
}

function WhoWeAre() {
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.3 });

  return (
    <section className="who-section">
      {/* Subtle animated background waves & corner glows */}
      <div className="who-bg" aria-hidden="true">
        <div className="who-glow who-glow-tl"></div>
        <div className="who-glow who-glow-br"></div>
        <svg
          className="who-bottom-wave"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
        >
          <path
            d="M0,112 C260,36 520,152 820,88 C1080,32 1280,104 1440,68 L1440,160 L0,160 Z"
            fill="url(#whoWaveGrad)"
          />
          <path
            d="M0,126 C290,62 560,154 860,104 C1120,60 1300,118 1440,92"
            fill="none"
            stroke="url(#whoWaveStroke)"
            strokeWidth="2"
          />
          <defs>
            <linearGradient id="whoWaveGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(56, 189, 248, 0.12)" />
              <stop offset="50%" stopColor="rgba(59, 130, 246, 0.16)" />
              <stop offset="100%" stopColor="rgba(139, 92, 246, 0.12)" />
            </linearGradient>
            <linearGradient id="whoWaveStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(56, 189, 248, 0.55)" />
              <stop offset="50%" stopColor="rgba(59, 130, 246, 0.45)" />
              <stop offset="100%" stopColor="rgba(168, 85, 247, 0.55)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <Container>
        {/* Top Centered Header */}
        <motion.div
          className="who-header"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <div className="who-eyebrow">
            <span className="who-eyebrow-line" aria-hidden="true"></span>
            <span>WHO WE ARE</span>
            <span className="who-eyebrow-line" aria-hidden="true"></span>
          </div>

          <h2>
            Turning Vision Into{" "}
            <span className="who-title-gradient">
              Digital Reality
              <svg
                className="who-title-swoosh"
                viewBox="0 0 280 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 10.5C80 3 190 2.5 276 8.5"
                  stroke="url(#whoSwooshGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="whoSwooshGrad" x1="0" y1="0" x2="280" y2="0" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#38BDF8" />
                    <stop offset="0.55" stopColor="#3B82F6" />
                    <stop offset="1" stopColor="#A855F7" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h2>

          <p>
            We build scalable digital products that help startups and businesses
            innovate, grow and succeed.
          </p>
        </motion.div>

        {/* Three Visual Zones */}
        <div className="who-zones">
          {/* LEFT ZONE */}
          <motion.div
            className="who-left"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <span className="who-badge">ABOUT CRAFFIXWEB</span>

            <h3>
              We Don&apos;t Just Build
              <span> Software.</span>
            </h3>

            <p>
              CraffixWeb Technologies is a modern software company focused on
              building websites, enterprise applications, AI-powered products
              and scalable digital platforms.
            </p>

            <p>
              We believe technology should solve real business problems. Every
              project we build combines thoughtful design, clean architecture
              and modern development practices.
            </p>
          </motion.div>

          {/* CENTER ZONE: Floating 3D-style CW Emblem */}
          <motion.div
            className="who-center"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="cw-stage">
              <div className="cw-orbit-ring cw-orbit-ring-1" aria-hidden="true"></div>
              <div className="cw-orbit-ring cw-orbit-ring-2" aria-hidden="true"></div>

              <div className="cw-cube-float">
                <div className="cw-cube">
                  <span className="cw-letter-c">C</span>
                  <span className="cw-letter-w">W</span>
                </div>
              </div>

              <div className="cw-pedestal" aria-hidden="true">
                <span className="cw-pedestal-ring cw-pedestal-ring-outer"></span>
                <span className="cw-pedestal-ring cw-pedestal-ring-inner"></span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT ZONE: Core Values with Curved Luminous Path */}
          <div className="who-right">
            <div className="who-values-badge-wrap">
              <span className="who-values-badge">OUR CORE VALUES</span>
            </div>

            <div className="who-values-track-wrap">
              {/* Curved luminous arc SVG with moving particle */}
              <svg
                className="who-arc-svg"
                viewBox="0 0 90 420"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="whoArcGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="50%" stopColor="#6366F1" />
                    <stop offset="100%" stopColor="#A855F7" />
                  </linearGradient>
                  <filter id="whoNodeGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <path
                  id="whoCurvedPath"
                  d="M78,12 C24,95 24,325 78,408"
                  fill="none"
                  stroke="url(#whoArcGrad)"
                  strokeWidth="2"
                  strokeOpacity="0.65"
                />

                {/* Glowing node dots aligned with the 4 cards */}
                <circle cx="52" cy="56" r="4.5" fill="#38BDF8" filter="url(#whoNodeGlow)" />
                <circle cx="38" cy="158" r="4.5" fill="#A855F7" filter="url(#whoNodeGlow)" />
                <circle cx="38" cy="262" r="4.5" fill="#38BDF8" filter="url(#whoNodeGlow)" />
                <circle cx="52" cy="364" r="4.5" fill="#A855F7" filter="url(#whoNodeGlow)" />

                {/* Moving light particle along the curved path */}
                <circle r="4" fill="#FFFFFF" filter="url(#whoNodeGlow)">
                  <animateMotion
                    dur="4.2s"
                    repeatCount="indefinite"
                    path="M78,12 C24,95 24,325 78,408"
                  />
                </circle>
              </svg>

              <div className="who-values-list">
                {features.map((item, index) => (
                  <motion.div
                    className="who-value-card"
                    key={item.title}
                    style={{
                      "--val-accent": item.accent,
                      "--val-soft": item.accentSoft,
                    }}
                    initial={{ opacity: 0, x: 32 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="who-value-icon">{item.icon}</div>
                    <div className="who-value-content">
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Statistics Cards */}
        <motion.div
          ref={statsRef}
          className="who-stats-row"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="who-stat-card"
              style={{
                "--stat-accent": stat.accent,
                "--stat-soft": stat.accentSoft,
              }}
            >
              <div className="who-stat-icon">{stat.icon}</div>
              <div className="who-stat-info">
                <h3>
                  <CountUpStat
                    target={stat.target}
                    suffix={stat.suffix}
                    inView={statsInView}
                  />
                </h3>
                <span>{stat.label}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

export default WhoWeAre;
