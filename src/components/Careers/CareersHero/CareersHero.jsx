import "./CareersHero.css";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiBriefcase, FiArrowUpRight, FiArrowRight } from "react-icons/fi";
import { FaUsers, FaLayerGroup, FaHandshake, FaChartLine } from "react-icons/fa";
import officeTeamImg from "../../../assets/images/careers/careers-office-team.jpg";

const heroStats = [
  { icon: FaUsers, value: "15+", label: "Projects Delivered" },
  { icon: FaLayerGroup, value: "7+", label: "Digital Products" },
  { icon: FaHandshake, value: "50+", label: "Happy Clients" },
  { icon: FaChartLine, value: "3+", label: "Years of Innovation" },
];

function CareersHero() {
  const scrollToTalentNetwork = () => {
    const target = document.querySelector(".talent-network, .talent-section, form");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="careers-hero">
      {/* Background Waves & Ambient Glows */}
      <div className="careers-hero-bg" aria-hidden="true">
        <div className="careers-glow careers-glow-left"></div>
        <div className="careers-glow careers-glow-right"></div>
        <svg
          className="careers-wave-bottom"
          viewBox="0 0 1440 130"
          preserveAspectRatio="none"
        >
          <path
            d="M0,95 C260,30 560,125 880,70 C1140,25 1310,95 1440,55 L1440,130 L0,130 Z"
            fill="url(#careersWaveGrad)"
          />
          <path
            d="M0,104 C260,42 560,132 880,82 C1140,38 1310,104 1440,68"
            fill="none"
            stroke="rgba(56, 189, 248, 0.35)"
            strokeWidth="1.5"
          />
          <defs>
            <linearGradient id="careersWaveGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(56, 189, 248, 0.1)" />
              <stop offset="50%" stopColor="rgba(37, 99, 235, 0.08)" />
              <stop offset="100%" stopColor="rgba(56, 189, 248, 0.12)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="careers-hero-container">
        {/* Rounded Split-Screen Hero Card */}
        <div className="careers-hero-card">
          {/* LEFT SIDE – CONTENT */}
          <motion.div
            className="careers-content"
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <div className="career-tag">
              <FiBriefcase className="career-tag-icon" />
              <span>CAREERS &amp; OPPORTUNITIES</span>
            </div>

            <h1>
              Build Your Future
              <br />
              With{" "}
              <span className="careers-brand-highlight">
                CraffixWeb
                <svg
                  className="careers-underline-swoosh"
                  viewBox="0 0 240 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 10.5C72 3 168 2.5 236 8.5"
                    stroke="url(#careersSwoosh)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="careersSwoosh" x1="0" y1="0" x2="240" y2="0" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#22D3EE" />
                      <stop offset="1" stopColor="#3B82F6" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h1>

            <p className="careers-desc">
              Join a passionate startup building modern websites, AI-powered
              applications, enterprise software, and digital experiences for
              businesses around the world.
            </p>

            <div className="career-buttons">
              <button
                type="button"
                className="careers-btn-primary"
                onClick={scrollToTalentNetwork}
              >
                <span>Join Talent Network</span>
                <FiArrowUpRight className="careers-btn-icon" />
              </button>

              <Link to="/contact" className="careers-btn-secondary">
                <span>Contact Us</span>
                <FiArrowRight className="careers-btn-icon" />
              </Link>
            </div>
          </motion.div>

          {/* RIGHT SIDE – WORKPLACE PHOTOGRAPH */}
          <motion.div
            className="careers-media"
            initial={{ opacity: 0, scale: 1.03 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, delay: 0.1 }}
          >
            <img
              src={officeTeamImg}
              alt="CraffixWeb engineers collaborating on laptops in a modern office"
              className="careers-office-img"
            />
            <div className="careers-media-overlay" aria-hidden="true"></div>
          </motion.div>
        </div>

        {/* BOTTOM STATISTICS STRIP */}
        <motion.div
          className="careers-stats-strip"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.15 }}
        >
          {heroStats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="careers-strip-item">
                <div className="careers-strip-icon">
                  <Icon />
                </div>
                <div className="careers-strip-text">
                  <h3>{stat.value}</h3>
                  <span>{stat.label}</span>
                </div>
                {idx < heroStats.length - 1 && (
                  <span className="careers-strip-divider" aria-hidden="true"></span>
                )}
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default CareersHero;
