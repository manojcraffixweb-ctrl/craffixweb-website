import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LuArrowRight,
  LuBot,
  LuCloud,
  LuCpu,
  LuDatabase,
  LuGlobe,
  LuLayers,
  LuLayoutDashboard,
  LuServer,
  LuShieldCheck,
  LuSmartphone,
  LuSparkles,
  LuTrendingUp,
} from "react-icons/lu";

import Container from "../../components/common/Container/Container";
import DevelopmentProcess from "../../components/ServicesPage/DevelopmentProcess/DevelopmentProcess";
import ServiceFAQ from "../../components/ServicesPage/ServiceFAQ/ServiceFAQ";
import ServicesCTA from "../../components/ServicesPage/ServicesCTA/ServicesCTA";
import "./Services.css";

const SERVICES_BENTO_ITEMS = [
  {
    id: "web-application-development",
    detailId: "custom-software-development",
    badge: "Featured Service",
    title: "Web Application Development",
    description:
      "Custom ERP, CRM, HRMS, Admin Panels and enterprise web applications tailored for your business.",
    icon: LuLayoutDashboard,
    accent: "blue",
    variant: "featured",
    tags: ["ERP & CRM", "HRMS", "Admin Panels", "Cloud APIs"],
  },
  {
    id: "website-development",
    detailId: "website-development",
    badge: "Web Presence",
    title: "Website Development",
    description:
      "Professional business, corporate, portfolio and eCommerce websites with modern responsive design.",
    icon: LuGlobe,
    accent: "cyan",
    variant: "standard",
  },
  {
    id: "mobile-app-development",
    detailId: "application-development",
    badge: "iOS & Android",
    title: "Mobile App Development",
    description:
      "Android and cross-platform mobile applications with excellent performance and user experience.",
    icon: LuSmartphone,
    accent: "indigo",
    variant: "standard",
  },
  {
    id: "ai-solutions",
    detailId: "custom-software-development",
    badge: "Intelligent Automation",
    title: "AI Solutions",
    description:
      "AI chatbots, automation systems, intelligent assistants and business productivity solutions.",
    icon: LuBot,
    accent: "violet",
    variant: "wide",
    tags: ["AI Chatbots", "Workflow Automation", "Smart Assistants"],
  },
  {
    id: "ui-ux-design",
    detailId: "graphic-design",
    badge: "Product Design",
    title: "UI / UX Design",
    description:
      "Modern user interfaces and seamless digital experiences focused on usability and conversion.",
    icon: LuLayers,
    accent: "purple",
    variant: "standard",
  },
  {
    id: "digital-marketing",
    detailId: "digital-marketing",
    badge: "Growth & Brand",
    title: "Digital Marketing",
    description:
      "SEO, social media marketing, branding and digital campaigns that accelerate business growth.",
    icon: LuTrendingUp,
    accent: "teal",
    variant: "standard",
  },
];

function FeaturedDashboardMockup() {
  return (
    <div className="featured-dashboard-mockup" aria-hidden="true">
      <div className="dash-ambient-glow" />
      <div className="dash-window">
        <div className="dash-topbar">
          <div className="dash-window-dots">
            <span />
            <span />
            <span />
          </div>
          <div className="dash-url-bar">enterprise.craffixweb.app</div>
          <span className="dash-live-pill">
            <span className="dash-live-dot" />
            Live
          </span>
        </div>

        <div className="dash-body">
          <div className="dash-sidebar">
            <div className="dash-nav-item active" />
            <div className="dash-nav-item" />
            <div className="dash-nav-item" />
            <div className="dash-nav-item" />
          </div>

          <div className="dash-main">
            <div className="dash-kpi-row">
              <div className="dash-kpi-card">
                <span className="kpi-label">Active Modules</span>
                <strong className="kpi-value">ERP · CRM</strong>
              </div>
              <div className="dash-kpi-card highlight">
                <span className="kpi-label">Automation</span>
                <strong className="kpi-value">99.9%</strong>
              </div>
              <div className="dash-kpi-card">
                <span className="kpi-label">Team Sync</span>
                <strong className="kpi-value">24/7</strong>
              </div>
            </div>

            <div className="dash-chart-panel">
              <div className="dash-chart-head">
                <span>Operations Velocity</span>
                <span className="dash-chart-delta">+38.4%</span>
              </div>
              <div className="dash-bars">
                <span style={{ height: "42%" }} />
                <span style={{ height: "64%" }} />
                <span style={{ height: "54%" }} />
                <span style={{ height: "78%" }} />
                <span style={{ height: "68%" }} />
                <span style={{ height: "92%" }} className="active" />
                <span style={{ height: "84%" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AiWorkflowStrip() {
  return (
    <div className="ai-bento-visual" aria-hidden="true">
      <div className="ai-node-chip">
        <LuSparkles className="ai-chip-icon" />
        <span>Prompt Engine</span>
      </div>
      <span className="ai-flow-line" />
      <div className="ai-node-chip active">
        <LuCpu className="ai-chip-icon" />
        <span>Agent Pipeline</span>
      </div>
      <span className="ai-flow-line" />
      <div className="ai-node-chip">
        <LuDatabase className="ai-chip-icon" />
        <span>Action Sync</span>
      </div>
    </div>
  );
}

function Services() {
  const navigate = useNavigate();

  const scrollToServices = () => {
    const section = document.getElementById("services-grid-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <Helmet>
        <title>Services | CraffixWeb Technologies</title>
        <meta
          name="description"
          content="From websites and enterprise software to AI-powered products, CraffixWeb Technologies helps businesses build, automate and scale with confidence."
        />
      </Helmet>

      <div className="services-page">
        {/* ==========================================================
            HERO SECTION - TWO-COLUMN DIGITAL SOLUTIONS SHOWCASE
        ========================================================== */}
        <section className="services-landing-hero">
          <div className="hero-ambient-layer" aria-hidden="true">
            <div className="hero-glow hero-glow-1" />
            <div className="hero-glow hero-glow-2" />
            <div className="hero-glow hero-glow-3" />
            <div className="hero-grid-pattern" />
          </div>

          <Container>
            <div className="services-hero-grid">
              {/* LEFT COLUMN */}
              <div className="services-hero-left">
                <motion.div
                  className="services-pill-badge"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                >
                  <span className="pill-pulse-dot" aria-hidden="true" />
                  <span>OUR SERVICES</span>
                </motion.div>

                <motion.h1
                  className="services-hero-headline"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.08 }}
                >
                  Complete Digital Solutions
                  <br />
                  <span className="gradient-text">For Modern Businesses</span>
                </motion.h1>

                <motion.p
                  className="services-hero-subtext"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.16 }}
                >
                  From websites and enterprise software to AI-powered products,
                  we help businesses build, automate and scale with confidence.
                </motion.p>

                <motion.div
                  className="services-hero-ctas"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.24 }}
                >
                  <button
                    type="button"
                    onClick={scrollToServices}
                    className="hero-primary-cta"
                  >
                    <span>Explore Our Services</span>
                    <LuArrowRight className="cta-arrow-ico" />
                  </button>
                </motion.div>
              </div>

              {/* RIGHT COLUMN: ABSTRACT TECHNOLOGY ILLUSTRATION */}
              <motion.div
                className="services-hero-right"
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.14 }}
              >
                <div className="ecosystem-stage" aria-hidden="true">
                  <svg
                    className="ecosystem-network-svg"
                    viewBox="0 0 540 460"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient id="netLineBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1E90FF" stopOpacity="0.65" />
                        <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.3" />
                      </linearGradient>
                      <linearGradient id="netLineViolet" x1="100%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.3" />
                      </linearGradient>
                    </defs>

                    <g className="orbit-group-inner">
                      <circle
                        cx="270"
                        cy="230"
                        r="138"
                        stroke="rgba(0, 229, 255, 0.26)"
                        strokeWidth="1.2"
                        strokeDasharray="6 8"
                      />
                      <circle cx="270" cy="92" r="3.5" fill="#00E5FF" />
                      <circle cx="270" cy="368" r="3.5" fill="#3B82F6" />
                    </g>

                    <g className="orbit-group-outer">
                      <circle
                        cx="270"
                        cy="230"
                        r="196"
                        stroke="rgba(139, 92, 246, 0.24)"
                        strokeWidth="1.1"
                        strokeDasharray="4 10"
                      />
                      <circle cx="74" cy="230" r="3.5" fill="#8B5CF6" />
                      <circle cx="466" cy="230" r="3.5" fill="#22D3EE" />
                    </g>

                    <path id="netPathWeb" d="M270 230 L124 92" stroke="url(#netLineBlue)" strokeWidth="1.5" />
                    <path id="netPathCloud" d="M270 230 L416 92" stroke="url(#netLineViolet)" strokeWidth="1.5" />
                    <path id="netPathMobile" d="M270 230 L124 368" stroke="url(#netLineViolet)" strokeWidth="1.5" />
                    <path id="netPathAi" d="M270 230 L416 368" stroke="url(#netLineBlue)" strokeWidth="1.5" />

                    <circle cx="124" cy="92" r="4" fill="#3B82F6" />
                    <circle cx="416" cy="92" r="4" fill="#00E5FF" />
                    <circle cx="124" cy="368" r="4" fill="#8B5CF6" />
                    <circle cx="416" cy="368" r="4" fill="#22D3EE" />
                  </svg>

                  {/* Top-Left: Web & Enterprise UI Module */}
                  <motion.div
                    className="eco-panel eco-web"
                    animate={{ y: [0, -7, 0] }}
                    transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div className="eco-panel-head">
                      <span className="eco-badge-icon blue">
                        <LuShieldCheck />
                      </span>
                      <span className="eco-tag blue">Enterprise Web</span>
                    </div>
                    <div className="eco-mini-ui">
                      <div className="eco-mini-bar" />
                      <div className="eco-mini-grid">
                        <span />
                        <span className="accent" />
                      </div>
                    </div>
                    <div className="eco-flow-mini">
                      <LuServer />
                      <span className="eco-flow-track" />
                      <LuDatabase />
                    </div>
                  </motion.div>

                  {/* Top-Right: Cloud Architecture Module */}
                  <motion.div
                    className="eco-panel eco-cloud"
                    animate={{ y: [0, 7, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                  >
                    <div className="eco-panel-head">
                      <span className="eco-badge-icon cyan">
                        <LuCloud />
                      </span>
                      <span className="eco-tag cyan">Cloud Systems</span>
                    </div>
                    <div className="eco-cloud-clusters">
                      <span className="cluster-pill active">API Mesh</span>
                      <span className="cluster-pill">Zero-Downtime</span>
                    </div>
                  </motion.div>

                  {/* Center Hub */}
                  <div className="eco-center-hub">
                    <div className="hub-glow-ring" />
                    <div className="hub-core-badge">
                      <LuCpu className="hub-chip-ico" />
                    </div>
                    <span className="hub-eyebrow">CRAFFIXWEB CORE</span>
                    <strong className="hub-title">Digital Stack</strong>
                  </div>

                  {/* Bottom-Left: Mobile Experience Module */}
                  <motion.div
                    className="eco-panel eco-mobile"
                    animate={{ y: [0, 7, 0] }}
                    transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                  >
                    <div className="eco-panel-head">
                      <span className="eco-badge-icon violet">
                        <LuSmartphone />
                      </span>
                      <span className="eco-tag violet">Mobile Apps</span>
                    </div>
                    <div className="eco-panel-sub">Cross-Platform Native UI</div>
                  </motion.div>

                  {/* Bottom-Right: AI Automation Module */}
                  <motion.div
                    className="eco-panel eco-ai"
                    animate={{ y: [0, -7, 0] }}
                    transition={{ duration: 4.1, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                  >
                    <div className="eco-panel-head">
                      <span className="eco-badge-icon cyan">
                        <LuBot />
                      </span>
                      <span className="eco-tag cyan">AI Automation</span>
                    </div>
                    <div className="eco-ai-flow">
                      <span className="ai-node" />
                      <span className="ai-connector" />
                      <span className="ai-node pulse" />
                      <span className="ai-connector" />
                      <span className="ai-node" />
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </Container>

          <div className="hero-bottom-transition" aria-hidden="true" />
        </section>

        {/* ==========================================================
            SERVICES BENTO GRID SECTION
        ========================================================== */}
        <section className="services-grid-section" id="services-grid-section">
          <Container>
            <div className="services-bento-header">
              <span className="section-subpill">WHAT WE OFFER</span>
              <h2 className="section-main-heading">
                Comprehensive Digital Services
              </h2>
              <p className="section-main-desc">
                End-to-end engineering, design, and AI capabilities engineered to
                power modern enterprises.
              </p>
            </div>

            <div className="services-bento-grid">
              {SERVICES_BENTO_ITEMS.map((service, index) => {
                const Icon = service.icon;
                const isFeatured = service.variant === "featured";
                const isWide = service.variant === "wide";

                return (
                  <motion.article
                    key={service.id}
                    className={`bento-service-card bento-accent-${service.accent} ${
                      isFeatured ? "bento-card--featured" : ""
                    } ${isWide ? "bento-card--wide" : ""}`}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: index * 0.06 }}
                  >
                    <div className="bento-card-content">
                      <div className="bento-card-top">
                        <div className="bento-icon-box" aria-hidden="true">
                          <Icon className="bento-icon" />
                        </div>
                        <span className="bento-badge">{service.badge}</span>
                      </div>

                      <h3 className="bento-card-title">{service.title}</h3>
                      <p className="bento-card-desc">{service.description}</p>

                      {service.tags && (
                        <div className="bento-tags">
                          {service.tags.map((tag) => (
                            <span key={tag} className="bento-tag">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {isWide && <AiWorkflowStrip />}

                      <div className="bento-card-footer">
                        <button
                          type="button"
                          className="bento-explore-link"
                          onClick={() => navigate(`/services/${service.detailId}`)}
                        >
                          <span>Explore Service</span>
                          <LuArrowRight className="bento-explore-arrow" />
                        </button>
                      </div>
                    </div>

                    {isFeatured && <FeaturedDashboardMockup />}
                  </motion.article>
                );
              })}
            </div>
          </Container>
        </section>

        {/* Development Process */}
        <DevelopmentProcess />

        {/* Service FAQ */}
        <ServiceFAQ />

        {/* Services Final CTA */}
        <ServicesCTA />
      </div>
    </>
  );
}

export default Services;