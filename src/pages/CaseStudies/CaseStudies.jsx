import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaSearch,
  FaTimes,
  FaArrowRight,
  FaCheckCircle,
  FaLayerGroup,
  FaCode,
  FaShoppingCart,
  FaBrain,
  FaBriefcase,
  FaProjectDiagram,
  FaChartBar,
  FaMicrochip,
} from "react-icons/fa";

import Container from "../../components/common/Container/Container";
import {
  caseStudies,
  caseStudyCategories
} from "../../data/caseStudiesData";
import "./CaseStudies.css";

const HERO_CATEGORY_CARDS = [
  { label: "Web Applications", icon: FaCode, accent: "cyan" },
  { label: "E-Commerce", icon: FaShoppingCart, accent: "violet" },
  { label: "Enterprise Solutions", icon: FaLayerGroup, accent: "blue" },
  { label: "AI & Automation", icon: FaBrain, accent: "violet" },
  { label: "Business Management", icon: FaBriefcase, accent: "cyan" },
  { label: "Workflow Systems", icon: FaProjectDiagram, accent: "violet" },
];

function CaseStudies() {
  const navigate = useNavigate();

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Projects");
  const [sortBy, setSortBy] = useState("recent"); // "recent" | "name"

  // 1. Trending Projects (3 cards)
  const trendingProjects = useMemo(() => {
    return caseStudies.filter((item) => item.isTrending).slice(0, 3);
  }, []);

  // 2. Featured Alternating Showcases
  const featuredShowcases = useMemo(() => {
    return caseStudies.filter((item) => item.isFeaturedShowcase).slice(0, 3);
  }, []);

  // 3. Filtered All Projects
  const filteredProjects = useMemo(() => {
    return caseStudies
      .filter((project) => {
        // Category filtering
        const matchesCategory =
          selectedCategory === "All Projects" ||
          project.category === selectedCategory ||
          project.subCategory === selectedCategory;

        if (!matchesCategory) return false;

        // Search filtering across title, description, category, and technologies
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchTitle = project.title.toLowerCase().includes(q);
          const matchDesc = project.description.toLowerCase().includes(q);
          const matchCat = project.category.toLowerCase().includes(q);
          const matchTech = (project.technologies || []).some((t) =>
            t.toLowerCase().includes(q)
          );
          return matchTitle || matchDesc || matchCat || matchTech;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "name") {
          return a.title.localeCompare(b.title);
        }
        return 0; // default recent
      });
  }, [searchQuery, selectedCategory, sortBy]);

  const handleHeroChipClick = (cat) => {
    if (selectedCategory === cat) {
      setSelectedCategory("All Projects");
    } else {
      setSelectedCategory(cat);
    }
    const target = document.getElementById("all-projects-section");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleClearSearch = () => {
    setSearchQuery("");
  };

  return (
    <>
      <Helmet>
        <title>Case Studies & Digital Solutions | CraffixWeb Technologies</title>
        <meta
          name="description"
          content="Explore how CraffixWeb transforms ideas into practical digital products through modern engineering, intelligent applications and innovative software solutions."
        />
      </Helmet>

      <div className="case-studies-page">
        {/* ==========================================================
            1. HERO SECTION – FUTURISTIC 3D GLOBE & CATEGORY CARDS
        ========================================================== */}
        <section className="case-studies-hero">
          <div className="hero-radial-lighting" aria-hidden="true" />
          <div className="hero-ambient-glow" aria-hidden="true" />

          {/* Glowing 3D Dotted Technology Globe & Light Trails */}
          <div className="hero-globe-backdrop" aria-hidden="true">
            <svg
              className="hero-globe-svg"
              viewBox="0 0 900 520"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <radialGradient id="csGlobeCrown" cx="50%" cy="18%" r="55%">
                  <stop offset="0%" stopColor="#A855F7" stopOpacity="0.55" />
                  <stop offset="45%" stopColor="#3B82F6" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#040918" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="csGlobeArc" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#22D3EE" stopOpacity="0" />
                  <stop offset="30%" stopColor="#38BDF8" stopOpacity="0.7" />
                  <stop offset="50%" stopColor="#C084FC" stopOpacity="0.9" />
                  <stop offset="70%" stopColor="#38BDF8" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="csTrailLeft" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="csTrailRight" x1="100%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#A855F7" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
                </linearGradient>
              </defs>

              <circle cx="450" cy="275" r="245" fill="url(#csGlobeCrown)" />
              <circle
                cx="450"
                cy="280"
                r="235"
                stroke="url(#csGlobeArc)"
                strokeWidth="1.5"
              />
              <ellipse
                cx="450"
                cy="280"
                rx="235"
                ry="84"
                stroke="rgba(56, 189, 248, 0.24)"
                strokeWidth="1"
                strokeDasharray="3 5"
              />
              <ellipse
                cx="450"
                cy="280"
                rx="235"
                ry="152"
                stroke="rgba(167, 139, 250, 0.2)"
                strokeWidth="1"
                strokeDasharray="2 6"
              />
              <ellipse
                cx="450"
                cy="280"
                rx="135"
                ry="235"
                stroke="rgba(56, 189, 248, 0.18)"
                strokeWidth="1"
                strokeDasharray="3 6"
              />
              <ellipse
                cx="450"
                cy="280"
                rx="62"
                ry="235"
                stroke="rgba(167, 139, 250, 0.16)"
                strokeWidth="1"
                strokeDasharray="2 6"
              />

              {/* Subtle Animated Side Light Trails */}
              <path
                d="M-40,390 C110,330 220,250 320,220"
                stroke="url(#csTrailLeft)"
                strokeWidth="1.6"
              />
              <path
                d="M940,390 C790,330 680,250 580,220"
                stroke="url(#csTrailRight)"
                strokeWidth="1.6"
              />
            </svg>
          </div>

          <div className="hero-horizon-glow" aria-hidden="true" />

          <Container>
            <div className="hero-central-content">
              {/* Floating Glassmorphic Technology Icons */}
              <div className="cs-float-tile cs-float-tile--tl" aria-hidden="true">
                <FaCode />
              </div>
              <div className="cs-float-tile cs-float-tile--ml" aria-hidden="true">
                <FaChartBar />
              </div>
              <div className="cs-float-tile cs-float-tile--tr" aria-hidden="true">
                <FaLayerGroup />
              </div>
              <div className="cs-float-tile cs-float-tile--mr" aria-hidden="true">
                <FaMicrochip />
              </div>

              <motion.h1
                className="hero-main-title"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                Building Technology.
                <br />
                <span className="hero-gradient-text">Digital Solutions.</span>
              </motion.h1>

              <motion.p
                className="hero-sub-description"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                Explore how CraffixWeb transforms ideas into practical digital
                products through modern engineering, intelligent applications
                and innovative software solutions.
              </motion.p>

              {/* Functional Glassmorphic Search Bar */}
              <motion.div
                className="hero-search-container"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18 }}
              >
                <div className="hero-search-box">
                  <FaSearch className="hero-search-lead-icon" aria-hidden="true" />
                  <input
                    type="text"
                    className="hero-search-input"
                    placeholder="Search projects, technologies, solutions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    aria-label="Search projects, technologies, solutions"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      className="hero-search-clear"
                      onClick={handleClearSearch}
                      aria-label="Clear search"
                    >
                      <FaTimes />
                    </button>
                  )}
                  <button
                    type="button"
                    className="hero-search-icon-btn"
                    aria-label="Submit project search"
                    onClick={() => {
                      const target = document.getElementById("all-projects-section");
                      if (target) target.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    <FaSearch />
                  </button>
                </div>
              </motion.div>

              {/* Six Compact Category Navigation Cards */}
              <motion.div
                className="hero-category-cards-row"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24 }}
              >
                {HERO_CATEGORY_CARDS.map((cat) => {
                  const Icon = cat.icon;
                  const isActive = selectedCategory === cat.label;
                  return (
                    <button
                      key={cat.label}
                      type="button"
                      className={`hero-category-card hero-category-card--${cat.accent} ${
                        isActive ? "active" : ""
                      }`}
                      onClick={() => handleHeroChipClick(cat.label)}
                    >
                      <span className="hero-cat-icon" aria-hidden="true">
                        <Icon />
                      </span>
                      <span className="hero-cat-label">{cat.label}</span>
                    </button>
                  );
                })}
              </motion.div>
            </div>
          </Container>
        </section>

        {/* ==========================================================
            2. TRENDING PROJECTS SECTION ("Featured Projects")
            Three professional project cards in 3-column layout
        ========================================================== */}
        <section className="trending-projects-section">
          <Container>
            <div className="section-title-wrap">
              <span className="section-eyebrow">PORTFOLIO SPOTLIGHT</span>
              <h2 className="section-heading">Featured Projects</h2>
              <p className="section-subtitle">
                Explore the technology and innovation behind our selected digital
                solutions.
              </p>
            </div>

            <div className="trending-cards-grid">
              {trendingProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  className="trending-project-card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  onClick={() => navigate(project.link)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") navigate(project.link);
                  }}
                  aria-label={`View details for ${project.title}`}
                >
                  <div className="card-cover-wrap">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="card-cover-img"
                      loading="lazy"
                    />
                    <span className="card-category-badge">
                      {project.subCategory || project.category}
                    </span>
                  </div>

                  <div className="card-content-body">
                    <h3 className="card-project-title">{project.title}</h3>
                    <p className="card-project-desc">{project.description}</p>

                    <div className="card-tech-tags">
                      {project.technologies.slice(0, 4).map((tech, idx) => (
                        <span key={idx} className="tech-badge">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="card-footer-link">
                      <span>View Project Details</span>
                      <FaArrowRight className="link-arrow" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        {/* ==========================================================
            3. FEATURED CASE STUDIES – HIGHLIGHTED PROJECT SHOWCASE
            Alternating layouts with contrast subtle neutral surfaces
        ========================================================== */}
        <section className="highlighted-showcases-section">
          {featuredShowcases.map((project, index) => {
            const isEven = index % 2 === 1; // Project 2 has image right, Project 1 & 3 have image left

            return (
              <div
                key={project.id}
                className={`showcase-block ${
                  isEven ? "showcase-reverse" : ""
                } showcase-bg-${index + 1}`}
              >
                <Container>
                  <div className="showcase-content-grid">
                    {/* Media Container */}
                    <div className="showcase-media-side">
                      <div className="showcase-img-frame">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="showcase-cover-img"
                          loading="lazy"
                        />
                      </div>
                    </div>

                    {/* Information Container */}
                    <div className="showcase-info-side">
                      <div className="showcase-badge-row">
                        <span className="showcase-pill">
                          {project.featuredBadge}
                        </span>
                        <span className="showcase-domain">{project.domain}</span>
                      </div>

                      <h3 className="showcase-headline">
                        {project.showcaseHeading}
                      </h3>

                      <p className="showcase-description">
                        {project.showcaseDescription}
                      </p>

                      <div className="showcase-highlights-box">
                        <h4 className="highlights-title">Key Capabilities:</h4>
                        <ul className="showcase-highlights-list">
                          {(project.highlights || []).map((h, i) => (
                            <li key={i}>
                              <FaCheckCircle className="check-ico" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="showcase-technologies-bar">
                        <span className="tech-bar-label">
                          <FaLayerGroup /> Technologies:
                        </span>
                        <div className="tech-chips-wrap">
                          {(project.technologies || []).map((t, i) => (
                            <span key={i} className="showcase-tech-chip">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="showcase-actions">
                        <button
                          type="button"
                          className="showcase-primary-btn"
                          onClick={() => navigate(project.link)}
                        >
                          <span>Explore Project</span>
                          <FaArrowRight />
                        </button>

                        <button
                          type="button"
                          className="showcase-secondary-btn"
                          onClick={() => navigate(project.link)}
                        >
                          <span>View Technologies</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </Container>
              </div>
            );
          })}
        </section>

        {/* ==========================================================
            4. ALL CASE STUDIES SECTION
            Organized 3-column project grid with Filter, Search & Sort
        ========================================================== */}
        <section className="all-projects-section" id="all-projects-section">
          <Container>
            <div className="all-projects-header">
              <span className="section-eyebrow">CATALOG</span>
              <h2 className="section-heading">Explore All Projects</h2>
              <p className="section-subtitle">
                Discover our growing collection of software projects and digital
                solutions.
              </p>

              {/* Controls Bar: Filters & Sort */}
              <div className="all-projects-controls">
                <div className="filter-chips-list">
                  {caseStudyCategories.map((cat) => {
                    const isSelected = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        className={`filter-chip ${
                          isSelected ? "selected" : ""
                        }`}
                        onClick={() => setSelectedCategory(cat)}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                <div className="sort-control-wrap">
                  <label htmlFor="case-study-sort" className="sort-label">
                    Sort By:
                  </label>
                  <select
                    id="case-study-sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="sort-dropdown-select"
                  >
                    <option value="recent">Most Recent</option>
                    <option value="name">Project Name</option>
                  </select>
                </div>
              </div>

              {/* Active Search/Filter Banner */}
              {(searchQuery.trim() || selectedCategory !== "All Projects") && (
                <div className="active-filters-banner">
                  <span>
                    Showing results for{" "}
                    {searchQuery.trim() && (
                      <strong>"{searchQuery.trim()}"</strong>
                    )}
                    {searchQuery.trim() &&
                      selectedCategory !== "All Projects" &&
                      " in "}
                    {selectedCategory !== "All Projects" && (
                      <strong>"{selectedCategory}"</strong>
                    )}
                  </span>
                  <button
                    type="button"
                    className="reset-filters-btn"
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("All Projects");
                    }}
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </div>

            {/* 3-Column Grid */}
            <div className="all-projects-grid">
              {filteredProjects.length > 0 ? (
                filteredProjects.map((project, index) => (
                  <motion.article
                    key={project.id}
                    className="all-project-card"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
                    onClick={() => navigate(project.link)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") navigate(project.link);
                    }}
                    aria-label={`View ${project.title}`}
                  >
                    <div className="all-card-img-wrap">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="all-card-img"
                        loading="lazy"
                      />
                      <span className="all-card-category">
                        {project.category}
                      </span>
                    </div>

                    <div className="all-card-body">
                      <h3 className="all-card-title">{project.title}</h3>
                      <p className="all-card-desc">{project.description}</p>

                      <div className="all-card-tech-row">
                        {project.technologies.slice(0, 3).map((tech, idx) => (
                          <span key={idx} className="tech-badge-sub">
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="tech-badge-sub more">
                            +{project.technologies.length - 3}
                          </span>
                        )}
                      </div>

                      <div className="all-card-footer">
                        <span className="view-details-action">
                          <span>View Details</span>
                          <FaArrowRight className="action-arrow" />
                        </span>
                      </div>
                    </div>
                  </motion.article>
                ))
              ) : (
                <div className="no-projects-box">
                  <h3>No matching projects found</h3>
                  <p>
                    Try adjusting your search query or choosing a different
                    category filter.
                  </p>
                  <button
                    type="button"
                    className="reset-all-btn"
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("All Projects");
                    }}
                  >
                    View All Projects
                  </button>
                </div>
              )}
            </div>
          </Container>
        </section>
      </div>
    </>
  );
}

export default CaseStudies;
