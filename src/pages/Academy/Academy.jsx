import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaArrowRight,
  FaCheckCircle,
  FaTimes,
  FaGraduationCap,
  FaLaptopCode,
  FaLightbulb,
  FaUsersCog,
  FaCogs,
  FaTerminal,
  FaCodeBranch,
  FaCompass,
} from "react-icons/fa";
import {
  FiBookOpen,
  FiAward,
  FiCode,
  FiCpu,
  FiLayers,
  FiCheckCircle,
} from "react-icons/fi";

import Container from "../../components/common/Container/Container";
import Button from "../../components/common/Button/Button";
import {
  academyCourses,
  academyWhyFeatures,
  learningHighlights,
} from "../../data/academyCoursesData";
import "./Academy.css";

function Academy() {
  const navigate = useNavigate();
  const [selectedCourse, setSelectedCourse] = useState(null);

  // Prevent background scrolling when preview modal is open
  useEffect(() => {
    if (selectedCourse) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedCourse]);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedCourse(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const scrollToCourses = () => {
    const el = document.getElementById("courses");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleEnquireCourse = (courseTitle) => {
    setSelectedCourse(null);
    navigate("/contact", { state: { course: courseTitle } });
  };

  return (
    <>
      <Helmet>
        <title>CraffixWeb Academy | Technical Courses & Training Programs</title>
        <meta
          name="description"
          content="Transform your passion for technology into practical skills with CraffixWeb Academy. Explore hands-on courses in Full Stack, AI & Machine Learning, IoT, UI/UX, Python, and Data Science."
        />
      </Helmet>

      <div className="academy-page">
        {/* ==========================================================
            HERO SECTION
        ========================================================== */}
        <section className="academy-hero">
          <div className="academy-ambient-glow glow-1" aria-hidden="true" />
          <div className="academy-ambient-glow glow-2" aria-hidden="true" />
          <div className="academy-grid-pattern" aria-hidden="true" />

          <Container>
            <div className="academy-hero-grid">
              {/* Left Column: Hero Copy */}
              <motion.div
                className="academy-hero-content"
                initial={{ opacity: 0, x: -35 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="academy-tag-badge">
                  <FaGraduationCap className="badge-cap-icon" />
                  <span>CRAFFIXWEB ACADEMY</span>
                </div>

                <h1 className="academy-hero-title">
                  Learn Today. <br />
                  <span className="gradient-text">Build Tomorrow.</span>
                </h1>

                <p className="academy-hero-desc">
                  Transform your passion for technology into practical skills.
                  Explore industry-relevant courses, gain hands-on experience,
                  and develop the confidence to build real-world digital
                  solutions.
                </p>

                <div className="academy-hero-buttons">
                  <Button
                    variant="primary"
                    size="large"
                    onClick={scrollToCourses}
                    className="hero-explore-btn"
                  >
                    <span>Explore Our Courses</span>
                    <FaArrowRight />
                  </Button>

                  <Button
                    variant="outline"
                    size="large"
                    onClick={() => navigate("/contact", { state: { fromAcademy: true } })}
                    className="hero-enquire-btn"
                  >
                    <span>Enquire Now</span>
                  </Button>
                </div>

                {/* Hero Stats / Trust Highlights */}
                <div className="academy-hero-stats">
                  <div className="hero-stat-item">
                    <span className="stat-number">6+</span>
                    <span className="stat-label">In-Demand Domains</span>
                  </div>
                  <div className="hero-stat-sep" />
                  <div className="hero-stat-item">
                    <span className="stat-number">100%</span>
                    <span className="stat-label">Practical Oriented</span>
                  </div>
                  <div className="hero-stat-sep" />
                  <div className="hero-stat-item">
                    <span className="stat-number">Real-World</span>
                    <span className="stat-label">Project Exposure</span>
                  </div>
                </div>
              </motion.div>

              {/* Right Column: Hero Showcase Visual Card */}
              <motion.div
                className="academy-hero-visual"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.15 }}
              >
                <div className="academy-showcase-card">
                  <div className="showcase-header">
                    <div className="showcase-dots">
                      <span className="dot dot-red" />
                      <span className="dot dot-yellow" />
                      <span className="dot dot-green" />
                    </div>
                    <div className="showcase-header-title">
                      <FaTerminal /> CraffixWeb Academy Code Lab
                    </div>
                  </div>

                  <div className="showcase-body">
                    <div className="code-line">
                      <span className="code-comment">// Welcome to CraffixWeb Academy</span>
                    </div>
                    <div className="code-line">
                      <span className="code-keyword">const</span>{" "}
                      <span className="code-var">learnerPath</span> = &#123;
                    </div>
                    <div className="code-line indent">
                      <span className="code-prop">focus</span>:{" "}
                      <span className="code-str">"Practical Skills"</span>,
                    </div>
                    <div className="code-line indent">
                      <span className="code-prop">approach</span>:{" "}
                      <span className="code-str">"Hands-on Building"</span>,
                    </div>
                    <div className="code-line indent">
                      <span className="code-prop">curriculum</span>: [
                      <span className="code-str">"Web"</span>,{" "}
                      <span className="code-str">"AI"</span>,{" "}
                      <span className="code-str">"IoT"</span>,{" "}
                      <span className="code-str">"Design"</span>,{" "}
                      <span className="code-str">"Python"</span>,{" "}
                      <span className="code-str">"Data"</span>],
                    </div>
                    <div className="code-line indent">
                      <span className="code-prop">outcome</span>:{" "}
                      <span className="code-keyword">async</span> () =&gt; &#123;
                    </div>
                    <div className="code-line double-indent">
                      <span className="code-keyword">await</span> buildRealWorldProjects();
                    </div>
                    <div className="code-line indent">&#125;</div>
                    <div className="code-line">&#125;;</div>

                    {/* Floating Tech Badges */}
                    <div className="floating-badge badge-1">
                      <FaLaptopCode />
                      <span>Full Stack Ready</span>
                    </div>
                    <div className="floating-badge badge-2">
                      <FiCpu />
                      <span>AI & Automation</span>
                    </div>
                    <div className="floating-badge badge-3">
                      <FiLayers />
                      <span>Modern UI/UX</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* ==========================================================
            COURSES WE OFFER SECTION
        ========================================================== */}
        <section className="academy-courses-section" id="courses">
          <Container>
            <div className="section-head-center">
              <span className="section-pill">TRAINING PROGRAMS</span>
              <h2 className="section-title">Explore Our Courses</h2>
              <p className="section-subtitle">
                Discover the technologies shaping tomorrow and choose the
                learning path that matches your ambitions.
              </p>
            </div>

            <div className="academy-courses-grid">
              {academyCourses.map((course, index) => {
                const IconComponent = course.icon;
                return (
                  <motion.div
                    key={course.id}
                    className="course-card"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    whileHover={{ y: -8 }}
                  >
                    {/* Course Card Top Media Banner */}
                    <div className="course-card-image-wrap">
                      <img
                        src={course.image}
                        alt={course.title}
                        className="course-card-image"
                        loading="lazy"
                      />
                      <div className="course-image-overlay" />
                      <span className="course-badge">{course.badge}</span>
                      <div className="course-icon-floating">
                        <IconComponent />
                      </div>
                    </div>

                    {/* Course Card Body */}
                    <div className="course-card-body">
                      <h3 className="course-card-title">{course.title}</h3>
                      <p className="course-card-desc">{course.shortDescription}</p>

                      {/* Tech Tags */}
                      <div className="course-tags">
                        {course.tags.slice(0, 4).map((tag, tIdx) => (
                          <span key={tIdx} className="course-tag-pill">
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Key Learning Topics Snippet */}
                      <div className="course-topics-snippet">
                        <span className="snippet-label">Key Topics:</span>
                        <ul className="snippet-list">
                          {course.topics.slice(0, 4).map((topic, topIdx) => (
                            <li key={topIdx}>
                              <FiCheckCircle className="check-icon" />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Action Button */}
                      <div className="course-card-footer">
                        <button
                          type="button"
                          className="explore-course-btn"
                          onClick={() => setSelectedCourse(course)}
                        >
                          <span>Explore Course</span>
                          <FaArrowRight />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </Container>
        </section>

        {/* ==========================================================
            WHY CHOOSE CRAFFIXWEB ACADEMY SECTION
        ========================================================== */}
        <section className="academy-why-section">
          <Container>
            <div className="section-head-center why-head-center">
              <span className="section-pill">OUR ADVANTAGE</span>
              <h2 className="section-title">Why Learn With CraffixWeb?</h2>
              <p className="section-subtitle">
                A modern training environment designed to equip you with real
                confidence and engineering competence.
              </p>
            </div>

            <div className="why-academy-grid">
              {academyWhyFeatures.map((feat) => {
                const iconMap = {
                  1: FaLaptopCode,
                  2: FaCogs,
                  3: FiCode,
                  4: FaUsersCog,
                };
                const FeatureIcon = iconMap[feat.id] || FaLightbulb;

                return (
                  <motion.div
                    key={feat.id}
                    className={`why-academy-card ${feat.accent}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                  >
                    <div className="why-card-top-row">
                      <div className="why-academy-icon">
                        <FeatureIcon />
                      </div>
                      <span className="why-step-number">0{feat.id}</span>
                    </div>
                    <h3 className="why-card-title">{feat.title}</h3>
                    <p className="why-card-desc">{feat.description}</p>
                    <div className="why-card-accent-line" />
                  </motion.div>
                );
              })}
            </div>
          </Container>
        </section>

        {/* ==========================================================
            LEARNING EXPERIENCE SECTION ("Learn Beyond the Classroom")
        ========================================================== */}
        <section className="academy-experience-section">
          <Container>
            <div className="section-head-center">
              <span className="section-pill">PRACTICAL PEDAGOGY</span>
              <h2 className="section-title">Learn Beyond the Classroom</h2>
              <p className="section-subtitle">
                Traditional theory is not enough. We immerse you in authentic
                developer practices that mirror genuine engineering workflows.
              </p>
            </div>

            <div className="experience-layout">
              {/* Left Column: 5 Highlight Cards */}
              <div className="experience-cards-column">
                {learningHighlights.map((hl, hIdx) => {
                  const iconsList = [
                    FiCode,
                    FaCodeBranch,
                    FaCompass,
                    FaLightbulb,
                    FiAward,
                  ];
                  const HIcon = iconsList[hIdx % iconsList.length];

                  return (
                    <motion.div
                      key={hIdx}
                      className="experience-item"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: hIdx * 0.08 }}
                    >
                      <div className="experience-item-icon">
                        <HIcon />
                      </div>
                      <div className="experience-item-content">
                        <h4>{hl.title}</h4>
                        <p>{hl.desc}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Right Column: Visual Methodology Card */}
              <div className="experience-visual-column">
                <div className="experience-feature-box">
                  <div className="feature-box-glow" />
                  <span className="feature-box-badge">THE CRAFFIXWEB WAY</span>
                  <h3>Bridging Education and Industry</h3>
                  <p>
                    Every course is formulated by tech practitioners. You don't
                    just absorb slide decks—you craft functional codebases,
                    integrate dynamic APIs, debug live issues, and build
                    portfolios that speak for themselves.
                  </p>

                  <div className="feature-checklist">
                    <div className="check-row">
                      <FaCheckCircle className="check-icon" />
                      <span>Hands-on coding exercises with real frameworks</span>
                    </div>
                    <div className="check-row">
                      <FaCheckCircle className="check-icon" />
                      <span>Real-world project exposure from day one</span>
                    </div>
                    <div className="check-row">
                      <FaCheckCircle className="check-icon" />
                      <span>Technology exploration across modern stacks</span>
                    </div>
                    <div className="check-row">
                      <FaCheckCircle className="check-icon" />
                      <span>Practical problem-solving and algorithmic thinking</span>
                    </div>
                    <div className="check-row">
                      <FaCheckCircle className="check-icon" />
                      <span>Continuous skill development tailored for builders</span>
                    </div>
                  </div>

                  <div className="feature-box-cta">
                    <Button
                      variant="primary"
                      size="medium"
                      onClick={scrollToCourses}
                    >
                      <span>Choose Your Course</span>
                      <FaArrowRight />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* ==========================================================
            FINAL CALL TO ACTION SECTION
        ========================================================== */}
        <section className="academy-cta-section">
          <Container>
            <motion.div
              className="academy-cta-box"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              <div className="cta-ambient-glow" aria-hidden="true" />
              <span className="cta-pill-tag">START LEARNING TODAY</span>
              <h2 className="cta-headline">Your Tech Journey Starts Here.</h2>
              <p className="cta-description">
                Ready to explore technology and develop your skills? Connect
                with CraffixWeb Academy to learn more about our training
                programs.
              </p>

              <div className="cta-action-buttons">
                <Button
                  variant="primary"
                  size="large"
                  onClick={scrollToCourses}
                  className="cta-primary-btn"
                >
                  <span>Explore Courses</span>
                  <FaArrowRight />
                </Button>

                <Button
                  variant="outline"
                  size="large"
                  onClick={() => navigate("/contact", { state: { fromAcademy: true } })}
                  className="cta-secondary-btn"
                >
                  <span>Contact Academy</span>
                </Button>
              </div>
            </motion.div>
          </Container>
        </section>

        {/* ==========================================================
            COURSE DETAIL PREVIEW MODAL
        ========================================================== */}
        <AnimatePresence>
          {selectedCourse && (
            <div className="modal-backdrop" onClick={() => setSelectedCourse(null)}>
              <motion.div
                className="modal-content"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="course-modal-title"
              >
                {/* Modal Header */}
                <div className="modal-header">
                  <div className="modal-title-wrap">
                    <span className="modal-badge">{selectedCourse.badge}</span>
                    <h2 id="course-modal-title" className="modal-title">
                      {selectedCourse.title}
                    </h2>
                  </div>
                  <button
                    type="button"
                    className="modal-close-btn"
                    onClick={() => setSelectedCourse(null)}
                    aria-label="Close Course Preview"
                  >
                    <FaTimes />
                  </button>
                </div>

                {/* Modal Body */}
                <div className="modal-body">
                  {/* Course Overview */}
                  <div className="modal-section">
                    <h4 className="modal-section-title">Course Description</h4>
                    <p className="modal-desc">{selectedCourse.shortDescription}</p>
                  </div>

                  {/* Technologies Covered */}
                  <div className="modal-section">
                    <h4 className="modal-section-title">Technologies Covered</h4>
                    <div className="modal-tech-tags">
                      {selectedCourse.tags.map((tag, idx) => (
                        <span key={idx} className="modal-tech-badge">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Topics Covered */}
                  <div className="modal-section">
                    <h4 className="modal-section-title">Learning Topics</h4>
                    <ul className="modal-topics-list">
                      {selectedCourse.topics.map((topic, idx) => (
                        <li key={idx}>
                          <FiCheckCircle className="modal-check-icon" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Skills Learners Can Develop */}
                  <div className="modal-section">
                    <h4 className="modal-section-title">
                      Skills Learners Can Develop
                    </h4>
                    <ul className="modal-skills-list">
                      {selectedCourse.skills.map((skill, idx) => (
                        <li key={idx}>
                          <FaCheckCircle className="modal-skill-icon" />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Modal Footer / Enquiry CTA */}
                <div className="modal-footer">
                  <div className="modal-enquiry-note">
                    <FiBookOpen className="note-icon" />
                    <span>
                      Interested in this program? Connect with our team for detailed
                      syllabi and enrollment guidance.
                    </span>
                  </div>
                  <Button
                    variant="primary"
                    size="medium"
                    onClick={() => handleEnquireCourse(selectedCourse.title)}
                    className="modal-enquire-btn"
                  >
                    <span>Enquire About This Course</span>
                    <FaArrowRight />
                  </Button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

export default Academy;
