import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaCheckCircle,
  FaCalendarAlt,
  FaTools,
  FaCode,
  FaDatabase,
  FaMobile,
  FaChartBar,
  FaServer,
  FaShieldAlt
} from "react-icons/fa";

import Container from "../../components/common/Container/Container";
import Button from "../../components/common/Button/Button";
import { worksProducts } from "../../data/worksData";
import ProductComparison from "../../components/Products/ProductComparison/ProductComparison";
import WorksIndustries from "../../components/Works/WorksIndustries/WorksIndustries";
import ProductFAQ from "../../components/Products/ProductFAQ/ProductFAQ";
import CTA from "../../components/CTA/CTA";
import "./Works.css";

function Works() {
  const navigate = useNavigate();

  const scrollToWorks = () => {
    const el = document.getElementById("works-products-grid");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <Helmet>
        <title>Works &amp; Products | CraffixWeb Technologies</title>
        <meta
          name="description"
          content="Explore the products and software solutions developed by CraffixWeb to address practical needs through technology and innovation."
        />
      </Helmet>

      <div className="works-page">
        {/* ==========================================================
            WORKS HERO
        ========================================================== */}
        <section className="works-hero-section">
          <div className="hero-glow hero-glow-1" aria-hidden="true" />
          <div className="hero-glow hero-glow-2" aria-hidden="true" />
          <div className="hero-grid-pattern" aria-hidden="true" />

          <Container>
            <div className="works-hero-inner">

              {/* LEFT COLUMN – existing text & CTAs */}
              <div className="works-hero-left">
                <motion.span
                  className="works-hero-pill"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  CRAFFIXWEB WORKS &amp; PRODUCTS
                </motion.span>

                <motion.h1
                  className="works-hero-title"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  Turning Ideas Into{" "}
                  <span className="gradient-text">Digital Products.</span>
                </motion.h1>

                <motion.p
                  className="works-hero-desc"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  Explore the products and software solutions developed by
                  CraffixWeb to address practical needs through technology and
                  innovation.
                </motion.p>

                <motion.div
                  className="works-hero-actions"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <Button variant="primary" size="large" onClick={scrollToWorks}>
                    <span>Explore Our Works</span>
                    <FaArrowRight />
                  </Button>

                  <Button
                    variant="outline"
                    size="large"
                    onClick={() => navigate("/book-consultation")}
                  >
                    <FaCalendarAlt />
                    <span>Book Consultation</span>
                  </Button>
                </motion.div>
              </div>

              {/* RIGHT COLUMN – premium software visual composition */}
              <motion.div
                className="works-hero-right"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                aria-hidden="true"
              >
                {/* Main dashboard card */}
                <div className="wh-main-card">
                  <div className="wh-card-header">
                    <div className="wh-card-dots">
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="wh-card-title-bar">
                      <FaCode className="wh-bar-icon" />
                      <span>CrewDesk — Dashboard</span>
                    </div>
                  </div>
                  <div className="wh-card-body">
                    {/* Stat row */}
                    <div className="wh-stat-row">
                      {[
                        { label: "Active Users", val: "1,284", color: "#22d3ee" },
                        { label: "Tasks Done",   val: "94%",   color: "#10b981" },
                        { label: "Uptime",        val: "99.9%", color: "#818cf8" }
                      ].map((s) => (
                        <div className="wh-stat-box" key={s.label}>
                          <span className="wh-stat-val" style={{ color: s.color }}>
                            {s.val}
                          </span>
                          <span className="wh-stat-label">{s.label}</span>
                        </div>
                      ))}
                    </div>

                    {/* Animated chart bars */}
                    <div className="wh-chart-area">
                      <div className="wh-chart-label">
                        <FaChartBar />
                        <span>Activity Overview</span>
                      </div>
                      <div className="wh-bars">
                        {[55, 72, 60, 85, 68, 90, 78].map((h, i) => (
                          <div
                            key={i}
                            className="wh-bar"
                            style={{
                              height: `${h}%`,
                              animationDelay: `${i * 0.12}s`
                            }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Live activity feed */}
                    <div className="wh-activity">
                      {[
                        { icon: <FaDatabase />, text: "Database synced", time: "just now", dot: "#10b981" },
                        { icon: <FaServer />,   text: "API deployed",    time: "2m ago",   dot: "#22d3ee" },
                        { icon: <FaShieldAlt />,text: "Auth validated",  time: "5m ago",   dot: "#818cf8" }
                      ].map((item, i) => (
                        <div className="wh-activity-row" key={i}>
                          <span className="wh-activity-dot" style={{ background: item.dot }} />
                          <span className="wh-activity-icon">{item.icon}</span>
                          <span className="wh-activity-text">{item.text}</span>
                          <span className="wh-activity-time">{item.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Floating mobile preview card */}
                <motion.div
                  className="wh-mobile-card"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
                >
                  <div className="wh-mobile-notch" />
                  <div className="wh-mobile-screen">
                    <FaMobile className="wh-mobile-icon" />
                    <div className="wh-mobile-lines">
                      <span />
                      <span />
                      <span className="wh-short" />
                    </div>
                    <div className="wh-mobile-badge">Mobile App</div>
                  </div>
                </motion.div>

                {/* Floating AI chip */}
                <motion.div
                  className="wh-ai-chip"
                  animate={{ y: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut", delay: 0.5 }}
                >
                  <span className="wh-ai-dot" />
                  <span>AI Powered</span>
                </motion.div>

                {/* Floating tech stack badge */}
                <motion.div
                  className="wh-tech-chip"
                  animate={{ y: [0, -7, 0] }}
                  transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut", delay: 1 }}
                >
                  <FaCode />
                  <span>React · Node.js · MongoDB</span>
                </motion.div>
              </motion.div>

            </div>
          </Container>
        </section>

        {/* ==========================================================
            PRODUCT SHOWCASE LISTING
        ========================================================== */}
        <section className="works-showcase-section" id="works-products-grid">
          <Container>
            <div className="section-head-center">
              <span className="subpill">SOFTWARE SOLUTIONS</span>
              <h2 className="main-heading">
                Actual Products Developed by CraffixWeb
              </h2>
              <p className="main-desc">
                From unified enterprise workspace management to intelligent
                automation and eCommerce, discover our proprietary software
                products.
              </p>
            </div>

            <div className="works-cards-grid">
              {worksProducts.map((product, index) => {
                const IconComponent = product.icon;
                return (
                  <motion.article
                    key={product.id}
                    className="product-showcase-card"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                  >
                    {/* Media Top Banner */}
                    <div className="product-card-media">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="product-banner-img"
                        loading="lazy"
                      />
                      <div className="media-gradient-overlay" />
                      <div className="product-badge-row">
                        <span className="category-badge">
                          {product.category}
                        </span>
                        <span className="status-badge">{product.status}</span>
                      </div>
                      <div className="product-floating-icon">
                        <IconComponent />
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="product-card-content">
                      <h3 className="product-name">{product.name}</h3>
                      <p className="product-tagline-text">{product.tagline}</p>
                      <p className="product-short-desc">
                        {product.shortDescription}
                      </p>

                      {/* Key Features */}
                      <div className="product-features-block">
                        <span className="features-headline">Key Features:</span>
                        <ul className="features-checklist">
                          {product.mainFeatures.slice(0, 4).map((feat, fIdx) => (
                            <li key={fIdx}>
                              <FaCheckCircle className="check-ico" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
                      {product.technologies && (
                        <div className="product-tech-pills">
                          <FaTools className="tools-ico" />
                          <div className="pills-wrap">
                            {product.technologies.slice(0, 4).map((tech, tIdx) => (
                              <span key={tIdx} className="tech-tag">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* View Product CTA */}
                      <div className="product-card-action-wrap">
                        <button
                          type="button"
                          className="view-product-btn"
                          onClick={() => navigate(`/works/${product.id}`)}
                        >
                          <span>View Product Details</span>
                          <FaArrowRight />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </Container>
        </section>

        {/* Existing Products Components Reused Cleanly */}
        <ProductComparison />
        <WorksIndustries />
        <ProductFAQ />

        {/* CTA */}
        <CTA />
      </div>
    </>
  );
}

export default Works;
