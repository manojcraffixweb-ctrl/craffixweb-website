import {
  FaSearch,
  FaTimes,
  FaLightbulb,
  FaCode,
  FaChartBar,
  FaLayerGroup,
} from "react-icons/fa";
import { motion } from "framer-motion";

import Container from "../../common/Container/Container";
import workspaceImg from "../../../assets/images/blog/blog-hero-workspace.jpg";
import "./BlogHero.css";

const TRENDING_TOPICS = [
  "Web Development",
  "Artificial Intelligence",
  "UI/UX Design",
  "Cloud Technologies",
  "Digital Marketing",
  "Business Growth",
];

const FLOATING_CATEGORIES = [
  {
    label: "Tech Insights",
    icon: FaLightbulb,
    positionClass: "bh-badge--insights",
    accentClass: "bh-badge-icon--amber",
  },
  {
    label: "How-To Guides",
    icon: FaCode,
    positionClass: "bh-badge--guides",
    accentClass: "bh-badge-icon--cyan",
  },
  {
    label: "Industry Trends",
    icon: FaChartBar,
    positionClass: "bh-badge--trends",
    accentClass: "bh-badge-icon--blue",
  },
  {
    label: "Case Studies",
    icon: FaLayerGroup,
    positionClass: "bh-badge--cases",
    accentClass: "bh-badge-icon--violet",
  },
];

function BlogHero({
  searchQuery = "",
  onSearchChange,
  selectedTopic = "All Insights",
  onSelectTopic,
}) {
  const handleTopicClick = (topic) => {
    if (onSelectTopic) {
      if (selectedTopic === topic) {
        onSelectTopic("All Insights");
      } else {
        onSelectTopic(topic);
      }
    }
    const target =
      document.querySelector(".featured-editorial-section") ||
      document.querySelector(".latest-articles");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleClearSearch = () => {
    if (onSearchChange) {
      onSearchChange("");
    }
  };

  const handleResetFilters = () => {
    if (onSearchChange) onSearchChange("");
    if (onSelectTopic) onSelectTopic("All Insights");
  };

  const isFiltered =
    Boolean(searchQuery && searchQuery.trim()) ||
    (selectedTopic && selectedTopic !== "All Insights");

  return (
    <section className="blog-hero editorial-workspace-hero">
      {/* Ambient Lighting & Subtle Dotted Mesh Waves */}
      <div className="hero-radial-glow glow-left" aria-hidden="true" />
      <div className="hero-radial-glow glow-right" aria-hidden="true" />

      <svg
        className="hero-mesh-wave hero-mesh-wave--left"
        viewBox="0 0 420 240"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M-20,60 C80,45 145,140 245,165 C315,182 365,160 415,195"
          stroke="url(#bhWaveLeft1)"
          strokeWidth="1.5"
        />
        <path
          d="M-20,90 C70,70 140,165 250,185 C325,198 370,180 415,212"
          stroke="url(#bhWaveLeft2)"
          strokeWidth="1.2"
          strokeDasharray="3 5"
        />
        <path
          d="M-20,120 C65,100 135,188 260,205 C330,215 375,200 415,228"
          stroke="rgba(56, 189, 248, 0.25)"
          strokeWidth="1"
          strokeDasharray="2 6"
        />
        <defs>
          <linearGradient id="bhWaveLeft1" x1="0" y1="0" x2="415" y2="195" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(139, 92, 246, 0.55)" />
            <stop offset="55%" stopColor="rgba(56, 189, 248, 0.45)" />
            <stop offset="100%" stopColor="rgba(37, 99, 235, 0)" />
          </linearGradient>
          <linearGradient id="bhWaveLeft2" x1="0" y1="0" x2="415" y2="212" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(34, 211, 238, 0.5)" />
            <stop offset="100%" stopColor="rgba(59, 130, 246, 0)" />
          </linearGradient>
        </defs>
      </svg>

      <svg
        className="hero-mesh-wave hero-mesh-wave--right"
        viewBox="0 0 420 240"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M440,55 C330,75 270,160 165,185 C95,202 45,180 5,215"
          stroke="url(#bhWaveRight1)"
          strokeWidth="1.5"
        />
        <path
          d="M440,85 C335,105 275,180 160,200 C90,212 45,198 5,228"
          stroke="url(#bhWaveRight2)"
          strokeWidth="1.2"
          strokeDasharray="3 5"
        />
        <defs>
          <linearGradient id="bhWaveRight1" x1="440" y1="55" x2="5" y2="215" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(34, 211, 238, 0.55)" />
            <stop offset="55%" stopColor="rgba(59, 130, 246, 0.45)" />
            <stop offset="100%" stopColor="rgba(139, 92, 246, 0)" />
          </linearGradient>
          <linearGradient id="bhWaveRight2" x1="440" y1="85" x2="5" y2="228" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(96, 165, 250, 0.5)" />
            <stop offset="100%" stopColor="rgba(34, 211, 238, 0)" />
          </linearGradient>
        </defs>
      </svg>

      <Container>
        {/* TWO-COLUMN HERO WORKSPACE */}
        <div className="blog-hero-grid">
          {/* LEFT SIDE */}
          <motion.div
            className="blog-hero-left"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="hero-editorial-title">
              <span className="title-white">Insights That Inspire</span>
              <br />
              <span className="title-gradient">Smarter Technology.</span>
            </h1>

            <p className="hero-editorial-subtitle">
              Explore expert perspectives, technology trends, and practical
              insights shaping the future of digital innovation.
            </p>

            {/* Functional Search Bar */}
            <div className="hero-search-wrapper">
              <div className="hero-search-bar">
                <input
                  type="text"
                  className="search-input"
                  placeholder="Search articles, topics, technologies..."
                  value={searchQuery}
                  onChange={(e) =>
                    onSearchChange && onSearchChange(e.target.value)
                  }
                  aria-label="Search articles, topics, technologies"
                />

                {searchQuery && (
                  <button
                    type="button"
                    className="search-clear-btn"
                    onClick={handleClearSearch}
                    aria-label="Clear search query"
                  >
                    <FaTimes />
                  </button>
                )}

                <button
                  type="button"
                  className="search-icon-btn"
                  aria-label="Submit search"
                  onClick={() => {
                    const target = document.querySelector(".latest-articles");
                    if (target) target.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <FaSearch />
                </button>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE – 3D DIGITAL EDITORIAL WORKSPACE */}
          <motion.div
            className="blog-hero-visual"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="bh-workspace-stage">
              <div className="bh-workspace-glow" aria-hidden="true" />

              <img
                src={workspaceImg}
                alt="3D digital editorial workspace with floating laptop and glass UI panels"
                className="bh-workspace-img"
              />

              {/* Crisp Glassmorphic Floating Category Badges */}
              {FLOATING_CATEGORIES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className={`bh-floating-badge ${item.positionClass}`}
                    aria-hidden="true"
                  >
                    <span className={`bh-badge-icon ${item.accentClass}`}>
                      <Icon />
                    </span>
                    <span className="bh-badge-label">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* CENTERED TRENDING TOPICS BAR */}
        <motion.div
          className="hero-trending-section"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
        >
          <div className="trending-divider-row">
            <span className="trending-line" aria-hidden="true" />
            <span className="trending-label">TRENDING:</span>
            <span className="trending-line" aria-hidden="true" />
          </div>

          <div className="hero-trending-topics-row">
            <div className="trending-pills-list">
              {TRENDING_TOPICS.map((topic) => {
                const isActive = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    className={`trending-pill ${isActive ? "active" : ""}`}
                    onClick={() => handleTopicClick(topic)}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>

            {isFiltered && (
              <button
                type="button"
                className="reset-all-filters-btn"
                onClick={handleResetFilters}
              >
                Reset to All
              </button>
            )}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

export default BlogHero;
