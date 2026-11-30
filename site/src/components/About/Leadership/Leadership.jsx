import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiPhone, FiMail, FiLinkedin, FiCompass, FiTrendingUp, FiCpu } from "react-icons/fi";

import "./Leadership.css";

import leadershipData from "./leadershipData";
import LeadershipModal from "./LeadershipModal";

const Leadership = () => {
  const [selectedLeader, setSelectedLeader] = useState(null);

  const ceo = leadershipData.find((item) => item.id === 1);
  const md = leadershipData.find((item) => item.id === 2);

  const executives = [
    ceo && {
      ...ceo,
      displayDesignation: "Founder & Chief Executive Officer",
      themeClass: "exec-panel--ceo",
      slideFrom: -50,
    },
    md && {
      ...md,
      displayDesignation: "Managing Director",
      themeClass: "exec-panel--md",
      slideFrom: 50,
    },
  ].filter(Boolean);

  const pillars = [
    { icon: <FiCompass />, label: "Strategic Vision" },
    { icon: <FiTrendingUp />, label: "Sustainable Growth" },
    { icon: <FiCpu />, label: "Innovation Focus" },
  ];

  return (
    <section className="leadership">
      {/* Gentle animated background */}
      <div className="leadership-bg" aria-hidden="true">
        <div className="leadership-bg-gradient"></div>
      </div>

      <div className="leadership-container">
        {/* Header */}
        <motion.div
          className="leadership-header"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <span className="leadership-tag">EXECUTIVE LEADERSHIP</span>
          <h2>
            The Leadership Behind{" "}
            <span className="leadership-brand-accent">CraffixWeb</span>
          </h2>
          <p>
            Meet the visionaries driving our innovation, growth, and long-term
            impact.
          </p>
        </motion.div>

        {/* Split-Screen Panels */}
        <div className="leadership-split">
          {executives.map((exec) => (
            <motion.article
              key={exec.id}
              className={`exec-panel ${exec.themeClass}`}
              initial={{ opacity: 0, x: exec.slideFrom }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              {/* Animated border light particle */}
              <span className="panel-border-particle" aria-hidden="true"></span>

              {/* Portrait on the left */}
              <div
                className="exec-portrait-wrap"
                onClick={() => setSelectedLeader(exec)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedLeader(exec);
                  }
                }}
                aria-label={`View profile for ${exec.name}`}
              >
                <img
                  src={exec.image}
                  alt={`${exec.name} - ${exec.displayDesignation}`}
                  className="exec-portrait"
                />
              </div>

              {/* Executive info on the right */}
              <div className="exec-info">
                <span className="exec-role-badge">
                  {exec.displayDesignation}
                </span>

                <h3>{exec.name}</h3>

                <p className="exec-bio">{exec.about}</p>

                <div className="exec-contacts">
                  {exec.phone && (
                    <a
                      href={`tel:${exec.phone.replace(/\s+/g, "")}`}
                      className="exec-contact-link"
                      aria-label={`Call ${exec.name}`}
                      title={exec.phone}
                    >
                      <FiPhone />
                      <span>{exec.phone}</span>
                    </a>
                  )}

                  {exec.email && (
                    <a
                      href={`mailto:${exec.email}`}
                      className="exec-contact-link"
                      aria-label={`Email ${exec.name}`}
                      title={exec.email}
                    >
                      <FiMail />
                      <span>{exec.email}</span>
                    </a>
                  )}

                  {exec.linkedin && (
                    <a
                      href={exec.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="exec-contact-link exec-contact-linkedin"
                      aria-label={`${exec.name} LinkedIn Profile`}
                    >
                      <FiLinkedin />
                      <span>LinkedIn</span>
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  className="exec-profile-btn"
                  onClick={() => setSelectedLeader(exec)}
                >
                  View Executive Profile
                </button>
              </div>
            </motion.article>
          ))}

          {/* Center Diagonal Divider & Floating CW Emblem */}
          <div className="split-center-divider" aria-hidden="true">
            <div className="split-diagonal-line"></div>
            <div className="cw-emblem-wrap">
              <div className="cw-emblem-ring"></div>
              <div className="cw-emblem">CW</div>
            </div>
          </div>
        </div>

        {/* Bottom Feature Strip */}
        <motion.div
          className="leadership-feature-strip"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.15 }}
        >
          {pillars.map((pillar, idx) => (
            <React.Fragment key={pillar.label}>
              <div className="feature-strip-item">
                <span className="feature-strip-icon">{pillar.icon}</span>
                <span>{pillar.label}</span>
              </div>
              {idx < pillars.length - 1 && (
                <span className="feature-strip-sep" aria-hidden="true"></span>
              )}
            </React.Fragment>
          ))}
        </motion.div>
      </div>

      {selectedLeader && (
        <LeadershipModal
          leader={selectedLeader}
          onClose={() => setSelectedLeader(null)}
        />
      )}
    </section>
  );
};

export default Leadership;
