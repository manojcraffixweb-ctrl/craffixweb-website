import "./MissionVision.css";
import Container from "../../common/Container/Container";
import { FaBullseye, FaEye, FaCompass, FaShieldAlt } from "react-icons/fa";
import { motion } from "framer-motion";

const foundationStages = [
  {
    number: "01",
    title: "OUR MISSION",
    description:
      "Empower businesses through AI-driven software, modern web technologies, and digital innovation.",
    icon: <FaBullseye />,
    accent: "#38BDF8",
    accentSoft: "rgba(56, 189, 248, 0.12)",
  },
  {
    number: "02",
    title: "OUR VISION",
    description:
      "Become one of India's most trusted technology companies delivering world-class software products.",
    icon: <FaEye />,
    accent: "#3B82F6",
    accentSoft: "rgba(59, 130, 246, 0.12)",
  },
  {
    number: "03",
    title: "OUR APPROACH",
    description:
      "Understand real business challenges, plan intelligent solutions, build scalable technology, and continuously improve through innovation.",
    icon: <FaCompass />,
    accent: "#6366F1",
    accentSoft: "rgba(99, 102, 241, 0.12)",
  },
  {
    number: "04",
    title: "OUR VALUES",
    description:
      "Innovation, Integrity, Excellence, Collaboration, Customer Commitment, and Continuous Learning.",
    icon: <FaShieldAlt />,
    accent: "#8B5CF6",
    accentSoft: "rgba(139, 92, 246, 0.12)",
  },
];

function MissionVision() {
  return (
    <section className="mission-section">
      {/* Subtle Background Wave & Gradient Shapes */}
      <div className="mission-bg-glow mission-bg-glow-left" aria-hidden="true"></div>
      <div className="mission-bg-glow mission-bg-glow-right" aria-hidden="true"></div>
      <svg
        className="mission-bg-wave"
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,96 C320,24 620,136 960,72 C1180,30 1330,68 1440,88 L1440,140 L0,140 Z"
          fill="url(#missionWaveGrad)"
        />
        <defs>
          <linearGradient id="missionWaveGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(56, 189, 248, 0.05)" />
            <stop offset="50%" stopColor="rgba(59, 130, 246, 0.07)" />
            <stop offset="100%" stopColor="rgba(139, 92, 246, 0.05)" />
          </linearGradient>
        </defs>
      </svg>

      <Container>
        <div className="foundation-header">
          <span className="foundation-tag">OUR FOUNDATION</span>
          <h2>
            From <span className="foundation-kw-blue">Purpose</span> to{" "}
            <span className="foundation-kw-violet">Impact</span>
          </h2>
          <p>
            Four core pillars guiding how we engineer intelligent software,
            partner with clients, and deliver lasting digital value.
          </p>
        </div>

        <div className="foundation-grid">
          {foundationStages.map((stage, index) => (
            <motion.article
              key={stage.number}
              className="foundation-card"
              style={{
                "--accent": stage.accent,
                "--accent-soft": stage.accentSoft,
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
            >
              <div className="foundation-card-accent" aria-hidden="true"></div>

              <div className="foundation-card-top">
                <div className="foundation-icon">{stage.icon}</div>
                <span className="foundation-number">{stage.number}</span>
              </div>

              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default MissionVision;
