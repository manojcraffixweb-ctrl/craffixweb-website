import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaCheckCircle,
  FaShieldAlt,
  FaBolt,
  FaLayerGroup,
} from "react-icons/fa";
import { RiDashboardHorizontalFill } from "react-icons/ri";
import { BsRobot } from "react-icons/bs";
import { HiOutlineCubeTransparent } from "react-icons/hi2";
import Container from "../../common/Container/Container";
import "./ProductsHero.css";

const heroProducts = [
  {
    id: "crewdesk",
    icon: RiDashboardHorizontalFill,
    title: "CrewDesk",
    subtitle: "Workspace Management",
    badge: "Flagship",
    accent: "cyan",
    features: ["Attendance", "Projects", "HR Management", "Task Tracking"],
    link: "/products/crewdesk",
  },
  {
    id: "ai-assistant",
    icon: BsRobot,
    title: "AI Assistant",
    subtitle: "Intelligent Automation",
    badge: "AI Suite",
    accent: "blue",
    features: ["AI Chat", "Analytics", "Workflow", "Automation"],
    link: "/products/ai-assistant",
  },
  {
    id: "custom-erp",
    icon: HiOutlineCubeTransparent,
    title: "Custom ERP",
    subtitle: "Business Suite",
    badge: "Enterprise",
    accent: "violet",
    features: ["CRM", "Finance", "Inventory", "Sales"],
    link: "/products/custom-erp",
  },
];

function ProductsHero() {
  const navigate = useNavigate();
  const [activeIdx, setActiveIdx] = useState(0);
  const activeProduct = heroProducts[activeIdx];

  const handleExploreClick = () => {
    const el = document.getElementById("featured-products");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/products");
    }
  };

  return (
    <section className="products-hero" id="products-hero">
      <div className="products-hero-glow glow-left" aria-hidden="true" />
      <div className="products-hero-glow glow-right" aria-hidden="true" />
      <div className="products-hero-grid-bg" aria-hidden="true" />

      <Container>
        <div className="products-hero-layout">
          {/* Left Column: Copy & CTAs */}
          <motion.div
            className="products-hero-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="hero-tag">OUR PRODUCTS</span>

            <h1 className="products-hero-title">
              Smart Software Products{" "}
              <span className="products-hero-highlight">
                Built for Modern Businesses
              </span>
            </h1>

            <p className="products-hero-desc">
              CraffixWeb Technologies develops scalable software products that
              streamline operations, improve productivity, and accelerate digital
              transformation for businesses of every size.
            </p>

            <div className="hero-buttons">
              <button
                type="button"
                className="primary-btn"
                onClick={handleExploreClick}
              >
                <span>Explore Products</span>
                <FaArrowRight />
              </button>

              <button
                type="button"
                className="secondary-btn"
                onClick={() => navigate("/contact")}
              >
                <span>Contact Us</span>
              </button>
            </div>

            <div className="products-hero-trust">
              <span>
                <FaShieldAlt /> Enterprise Security
              </span>
              <span>
                <FaBolt /> High Performance
              </span>
              <span>
                <FaLayerGroup /> Modular Architecture
              </span>
            </div>
          </motion.div>

          {/* Right Column: Interactive Product Suite Visual */}
          <motion.div
            className="products-hero-visual"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="suite-showcase-shell">
              <div className="suite-shell-header">
                <div className="suite-window-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="suite-shell-label">
                  CraffixWeb Product Ecosystem
                </span>
                <span className="suite-live-pill">
                  <span className="suite-live-dot" /> Live Suite
                </span>
              </div>

              {/* Interactive Product Tabs */}
              <div className="suite-tabs-row" role="tablist">
                {heroProducts.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`suite-tab-btn ${isActive ? "is-active" : ""}`}
                      onClick={() => setActiveIdx(idx)}
                    >
                      <Icon className="suite-tab-icon" />
                      <span>{item.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Product Spotlight */}
              <div className={`suite-spotlight accent-${activeProduct.accent}`}>
                <div className="suite-spotlight-top">
                  <div className="suite-spotlight-icon">
                    <activeProduct.icon />
                  </div>
                  <div className="suite-spotlight-meta">
                    <span className="suite-spotlight-badge">
                      {activeProduct.badge}
                    </span>
                    <h3>{activeProduct.title}</h3>
                    <p>{activeProduct.subtitle}</p>
                  </div>
                </div>

                <ul className="suite-feature-grid">
                  {activeProduct.features.map((feat) => (
                    <li key={feat}>
                      <FaCheckCircle />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="suite-spotlight-footer">
                  <button
                    type="button"
                    className="suite-detail-link"
                    onClick={() => navigate(activeProduct.link)}
                  >
                    <span>View {activeProduct.title}</span>
                    <FaArrowRight />
                  </button>
                </div>
              </div>

              {/* Quick Product Cards Strip */}
              <div className="suite-mini-cards">
                {heroProducts.map((product, index) => {
                  const Icon = product.icon;
                  return (
                    <button
                      key={product.id}
                      type="button"
                      className={`suite-mini-card ${
                        index === activeIdx ? "is-selected" : ""
                      }`}
                      onClick={() => navigate(product.link)}
                    >
                      <span className="mini-card-icon">
                        <Icon />
                      </span>
                      <span className="mini-card-text">
                        <strong>{product.title}</strong>
                        <small>{product.subtitle}</small>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default ProductsHero;
