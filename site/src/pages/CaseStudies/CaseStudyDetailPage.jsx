import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCheckCircle,
  FaInfoCircle,
  FaListUl,
  FaRocket,
  FaLightbulb
} from "react-icons/fa";

import Container from "../../components/common/Container/Container";
import Button from "../../components/common/Button/Button";
import { caseStudies } from "../../data/caseStudiesData";
import "./CaseStudyDetailPage.css";

const TOC_SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "Challenge" },
  { id: "approach", label: "Approach" },
  { id: "architecture", label: "Architecture" },
  { id: "features", label: "Features" },
  { id: "technologies", label: "Technologies" },
  { id: "implementation", label: "Implementation" },
  { id: "outcomes", label: "Outcomes" },
  { id: "takeaways", label: "Takeaways" }
];

function CaseStudyDetailPage() {
  const { studyId } = useParams();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("overview");

  // Lookup the requested study
  const study = caseStudies.find(
    (s) => s.id === studyId || s.slug === studyId
  );

  // Smooth scroll handler for sidebar in-page navigation
  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const yOffset = -90; // offset for sticky navbar
      const y =
        element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  // Scrollspy to update active TOC section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;
      for (const item of TOC_SECTIONS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!study) {
    return (
      <div className="case-detail-notfound">
        <Container>
          <div className="notfound-box">
            <h2>Case Study Not Found</h2>
            <p>
              The requested technology case study could not be located.
            </p>
            <Button
              variant="primary"
              size="medium"
              onClick={() => navigate("/case-studies")}
            >
              <FaArrowLeft />
              <span>Back to Case Studies</span>
            </Button>
          </div>
        </Container>
      </div>
    );
  }

  // Related projects (filter out current study and pick 2)
  const relatedProjects = caseStudies
    .filter((s) => s.id !== study.id)
    .slice(0, 2);

  const quickFacts = study.quickFacts || {
    projectType: "Web Application",
    industry: "Enterprise Technology",
    platform: "Web & Cloud Platform",
    technologyStack: study.technologies?.join(", "),
    projectCategory: study.category
  };

  const metrics = study.metrics || [];
  const sec = study.sections || {};

  return (
    <>
      <Helmet>
        <title>{study.title} – Technology Case Study | CraffixWeb</title>
        <meta
          name="description"
          content={
            sec.overview?.summary || study.description || study.showcaseDescription
          }
        />
      </Helmet>

      <div className="editorial-case-study-page">
        {/* ==========================================================
            1. CASE STUDY HERO
            Full-width professional hero with breadcrumb, title,
            compact metrics panel, and cover visual.
        ========================================================== */}
        <header className="case-study-hero">
          <Container>
            <div className="hero-inner-wrapper">
              {/* Breadcrumb Navigation */}
              <nav className="case-breadcrumb" aria-label="Breadcrumb">
                <Link to="/" className="breadcrumb-link">
                  Home
                </Link>
                <span className="breadcrumb-sep">/</span>
                <Link to="/case-studies" className="breadcrumb-link">
                  Case Studies
                </Link>
                <span className="breadcrumb-sep">/</span>
                <span className="breadcrumb-current">{study.title}</span>
              </nav>

              {/* Category & Title */}
              <div className="hero-header-block">
                <span className="case-category-badge">{study.category}</span>
                <motion.h1
                  className="case-hero-headline"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  {study.fullName || study.title}
                </motion.h1>
                <p className="case-hero-intro">
                  {study.showcaseDescription || study.description}
                </p>
              </div>

              {/* Compact Metrics Panel */}
              {metrics.length > 0 && (
                <div className="hero-metrics-panel">
                  {metrics.map((m, idx) => (
                    <div key={idx} className="metric-item">
                      <span className="metric-label">{m.label}</span>
                      <strong className="metric-value">{m.value}</strong>
                    </div>
                  ))}
                </div>
              )}

              {/* Cover Visual */}
              <div className="hero-cover-visual-wrap">
                <img
                  src={study.image}
                  alt={study.title}
                  className="hero-cover-visual"
                  loading="eager"
                />
              </div>
            </div>
          </Container>
        </header>

        {/* ==========================================================
            2. MAIN CONTENT & STICKY SIDEBAR LAYOUT
            Left: 75–78% main article content.
            Right: 22–25% sticky sidebar.
        ========================================================== */}
        <main className="case-study-main-layout">
          <Container>
            <div className="editorial-content-grid">
              {/* ======================================================
                  LEFT COLUMN: 9 EDITORIAL MAIN ARTICLE SECTIONS
              ====================================================== */}
              <article className="editorial-main-content">
                {/* 1. Project Overview */}
                {sec.overview && (
                  <section id="overview" className="editorial-section">
                    <div className="section-number-header">
                      <span className="section-idx">01</span>
                      <h2 className="section-title">{sec.overview.title}</h2>
                    </div>
                    <p className="editorial-lead-para">{sec.overview.summary}</p>
                    {sec.overview.insight && (
                      <div className="highlighted-insight-box">
                        <FaLightbulb className="insight-icon" />
                        <div className="insight-text">
                          <strong>Strategic Insight:</strong>
                          <p>{sec.overview.insight}</p>
                        </div>
                      </div>
                    )}
                  </section>
                )}

                {/* 2. Business Challenge */}
                {sec.challenge && (
                  <section id="challenge" className="editorial-section">
                    <div className="section-number-header">
                      <span className="section-idx">02</span>
                      <h2 className="section-title">{sec.challenge.title}</h2>
                    </div>
                    {sec.challenge.content?.map((para, i) => (
                      <p key={i} className="editorial-para">
                        {para}
                      </p>
                    ))}
                  </section>
                )}

                {/* 3. Our Approach */}
                {sec.approach && (
                  <section id="approach" className="editorial-section">
                    <div className="section-number-header">
                      <span className="section-idx">03</span>
                      <h2 className="section-title">{sec.approach.title}</h2>
                    </div>
                    {sec.approach.content?.map((para, i) => (
                      <p key={i} className="editorial-para">
                        {para}
                      </p>
                    ))}
                  </section>
                )}

                {/* 4. Solution Architecture */}
                {sec.architecture && (
                  <section id="architecture" className="editorial-section">
                    <div className="section-number-header">
                      <span className="section-idx">04</span>
                      <h2 className="section-title">{sec.architecture.title}</h2>
                    </div>
                    {sec.architecture.content?.map((para, i) => (
                      <p key={i} className="editorial-para">
                        {para}
                      </p>
                    ))}
                  </section>
                )}

                {/* 5. Key Features and Capabilities */}
                {sec.features && (
                  <section id="features" className="editorial-section">
                    <div className="section-number-header">
                      <span className="section-idx">05</span>
                      <h2 className="section-title">{sec.features.title}</h2>
                    </div>
                    <div className="features-capabilities-grid">
                      {sec.features.list?.map((feature, i) => (
                        <div key={i} className="feature-item-card">
                          <div className="feature-item-top">
                            <FaCheckCircle className="feature-check-icon" />
                            <h3 className="feature-item-name">{feature.name}</h3>
                          </div>
                          <p className="feature-item-desc">{feature.desc}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* 6. Technologies Used */}
                {sec.technologies && (
                  <section id="technologies" className="editorial-section">
                    <div className="section-number-header">
                      <span className="section-idx">06</span>
                      <h2 className="section-title">{sec.technologies.title}</h2>
                    </div>
                    <div className="tech-stack-table">
                      {sec.technologies.stack?.map((tech, i) => (
                        <div key={i} className="tech-row">
                          <span className="tech-name-pill">{tech.name}</span>
                          <span className="tech-role-desc">{tech.role}</span>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* 7. Implementation Highlights */}
                {sec.implementation && (
                  <section id="implementation" className="editorial-section">
                    <div className="section-number-header">
                      <span className="section-idx">07</span>
                      <h2 className="section-title">
                        {sec.implementation.title}
                      </h2>
                    </div>
                    <ul className="implementation-bullets-list">
                      {sec.implementation.highlights?.map((highlight, i) => (
                        <li key={i}>
                          <span className="bullet-dot" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {/* 8. Project Outcomes */}
                {sec.outcomes && (
                  <section id="outcomes" className="editorial-section">
                    <div className="section-number-header">
                      <span className="section-idx">08</span>
                      <h2 className="section-title">{sec.outcomes.title}</h2>
                    </div>
                    <div className="outcomes-panel-wrap">
                      {sec.outcomes.content?.map((para, i) => (
                        <div key={i} className="outcome-bullet-item">
                          <FaCheckCircle className="outcome-ico" />
                          <p>{para}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* 9. Key Takeaways */}
                {sec.takeaways && (
                  <section id="takeaways" className="editorial-section">
                    <div className="section-number-header">
                      <span className="section-idx">09</span>
                      <h2 className="section-title">{sec.takeaways.title}</h2>
                    </div>
                    {sec.takeaways.content?.map((para, i) => (
                      <p key={i} className="editorial-para">
                        {para}
                      </p>
                    ))}
                  </section>
                )}

                {/* Bottom Back Button & Action */}
                <div className="article-closing-bar">
                  <Link to="/case-studies" className="bottom-back-link">
                    <FaArrowLeft />
                    <span>Back to All Case Studies</span>
                  </Link>

                  <button
                    type="button"
                    className="consultation-bottom-btn"
                    onClick={() => navigate("/book-consultation")}
                  >
                    <span>Discuss Similar Project</span>
                    <FaArrowRight />
                  </button>
                </div>
              </article>

              {/* ======================================================
                  RIGHT COLUMN: COMPACT STICKY SIDEBAR (22–25%)
              ====================================================== */}
              <aside className="editorial-sticky-sidebar">
                <div className="sticky-sidebar-inner">
                  {/* Panel 1: Quick Facts */}
                  <div className="sidebar-card-widget">
                    <h3 className="widget-title">
                      <FaInfoCircle className="widget-ico" />
                      <span>Quick Facts</span>
                    </h3>
                    <dl className="quick-facts-list">
                      <div className="fact-row">
                        <dt>Project Type</dt>
                        <dd>{quickFacts.projectType}</dd>
                      </div>
                      <div className="fact-row">
                        <dt>Industry</dt>
                        <dd>{quickFacts.industry}</dd>
                      </div>
                      <div className="fact-row">
                        <dt>Platform</dt>
                        <dd>{quickFacts.platform}</dd>
                      </div>
                      <div className="fact-row">
                        <dt>Category</dt>
                        <dd>{quickFacts.projectCategory}</dd>
                      </div>
                      <div className="fact-row">
                        <dt>Stack</dt>
                        <dd className="stack-wrap">
                          {quickFacts.technologyStack}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Panel 2: In This Case Study (Table of Contents) */}
                  <div className="sidebar-card-widget">
                    <h3 className="widget-title">
                      <FaListUl className="widget-ico" />
                      <span>In This Case Study</span>
                    </h3>
                    <nav className="toc-nav-list" aria-label="Table of Contents">
                      {TOC_SECTIONS.map((item) => {
                        const isActive = activeSection === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            className={`toc-nav-item ${
                              isActive ? "active" : ""
                            }`}
                            onClick={() => scrollToSection(item.id)}
                          >
                            <span className="toc-indicator" />
                            <span>{item.label}</span>
                          </button>
                        );
                      })}
                    </nav>
                  </div>

                  {/* Panel 3: Related Projects */}
                  {relatedProjects.length > 0 && (
                    <div className="sidebar-card-widget">
                      <h3 className="widget-title">
                        <FaRocket className="widget-ico" />
                        <span>Related Projects</span>
                      </h3>
                      <div className="related-projects-list">
                        {relatedProjects.map((rel) => (
                          <Link
                            key={rel.id}
                            to={`/case-studies/${rel.id}`}
                            className="related-project-item"
                          >
                            <div className="related-thumb-wrap">
                              <img
                                src={rel.image}
                                alt={rel.title}
                                className="related-thumb-img"
                                loading="lazy"
                              />
                            </div>
                            <div className="related-info">
                              <span className="related-cat">
                                {rel.category}
                              </span>
                              <h4 className="related-title">{rel.title}</h4>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Panel 4: Direct Action */}
                  <div className="sidebar-card-widget consultation-widget">
                    <h3 className="consult-widget-title">Build With Us</h3>
                    <p className="consult-widget-desc">
                      Looking to build scalable software solutions? Connect with
                      our engineering team.
                    </p>
                    <button
                      type="button"
                      className="sidebar-cta-btn"
                      onClick={() => navigate("/book-consultation")}
                    >
                      <span>Book Consultation</span>
                      <FaArrowRight />
                    </button>
                  </div>
                </div>
              </aside>
            </div>
          </Container>
        </main>
      </div>
    </>
  );
}

export default CaseStudyDetailPage;
