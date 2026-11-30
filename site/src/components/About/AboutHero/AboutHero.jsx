import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight, FaRegEnvelope } from "react-icons/fa";
import HeroStats from "./HeroStats";
import TechOrbit from "./TechOrbit";
import "./AboutHero.css";

function AboutHero() {
  return (
    <section className="about-hero">
      {/* Background Effects */}
      <div className="hero-blur hero-blur-1"></div>
      <div className="hero-blur hero-blur-2"></div>
      <div className="hero-grid"></div>
      <div className="hero-wave" aria-hidden="true"></div>

      <div className="about-hero-container">
        <div className="about-hero-main">
          {/* LEFT */}
          <motion.div
            className="about-hero-left"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="hero-tag-row">
              <span className="hero-tag">ABOUT CRAFFIXWEB</span>
              <span className="hero-tag-line" aria-hidden="true"></span>
            </div>

            <h1>
              Building Digital
              <span> Solutions </span>
              That Drive Business{" "}
              <span className="growth-word">
                Growth
                <svg
                  className="growth-swoosh"
                  viewBox="0 0 180 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M3 10.5C48 3.5 118 2.5 177 8.5"
                    stroke="url(#growthGrad)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="growthGrad" x1="0" y1="0" x2="180" y2="0" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#2563EB" />
                      <stop offset="1" stopColor="#38BDF8" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h1>

            <p>
              CraffixWeb Technologies helps startups, businesses and enterprises
              transform ideas into scalable digital products through modern web,
              mobile, cloud and AI-powered solutions.
            </p>

            <div className="hero-buttons">
              <Link to="/services" className="primary-btn">
                <span>Explore Services</span>
                <FaArrowRight className="btn-icon" />
              </Link>

              <Link to="/contact" className="secondary-btn">
                <FaRegEnvelope className="btn-icon" />
                <span>Contact Us</span>
              </Link>
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            className="about-hero-right"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <TechOrbit />
          </motion.div>
        </div>

        {/* BOTTOM STATS ROW */}
        <motion.div
          className="about-hero-stats-wrap"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          <HeroStats />
        </motion.div>
      </div>
    </section>
  );
}

export default AboutHero;