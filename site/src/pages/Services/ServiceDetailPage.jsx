import { useParams, useNavigate, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCheckCircle,
  FaExclamationCircle,
  FaTools,
  FaLayerGroup,
  FaCalendarAlt,
  FaEnvelope
} from "react-icons/fa";

import Container from "../../components/common/Container/Container";
import Button from "../../components/common/Button/Button";
import { servicesData } from "../../data/servicesPageData";
import CTA from "../../components/CTA/CTA";
import "./ServiceDetailPage.css";

function ServiceDetailPage() {
  const { serviceId } = useParams();
  const navigate = useNavigate();

  const service = servicesData.find((s) => s.id === serviceId);

  if (!service) {
    return (
      <div className="service-detail-notfound">
        <Container>
          <div className="notfound-card">
            <h2>Service Not Found</h2>
            <p>
              The service you are looking for could not be found or may have been
              reorganized.
            </p>
            <Button
              variant="primary"
              size="medium"
              onClick={() => navigate("/services")}
            >
              <FaArrowLeft />
              <span>Back to Services</span>
            </Button>
          </div>
        </Container>
      </div>
    );
  }

  const IconComponent = service.icon;

  const handleEnquire = () => {
    navigate("/contact", {
      state: { service: service.title }
    });
  };

  return (
    <>
      <Helmet>
        <title>{service.title} | CraffixWeb Services</title>
        <meta name="description" content={service.description} />
      </Helmet>

      <div className="service-detail-page">
        {/* ==========================================================
            DETAIL HERO
        ========================================================== */}
        <section className="service-detail-hero">
          <div className="hero-glow hero-glow-1" aria-hidden="true" />
          <div className="hero-glow hero-glow-2" aria-hidden="true" />

          <Container>
            <div className="detail-hero-content">
              {/* Back navigation */}
              <Link to="/services" className="back-link">
                <FaArrowLeft />
                <span>All Services</span>
              </Link>

              <div className="detail-hero-badge-row">
                <div className="hero-icon-pill">
                  <IconComponent />
                </div>
                <span className="hero-badge">CRAFFIXWEB SERVICE</span>
              </div>

              <motion.h1
                className="detail-hero-title"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                {service.title}
              </motion.h1>

              <motion.p
                className="detail-hero-lead"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                {service.description}
              </motion.p>

              {/* Fast Action Buttons */}
              <div className="detail-hero-actions">
                <Button
                  variant="primary"
                  size="large"
                  onClick={handleEnquire}
                >
                  <FaEnvelope />
                  <span>Enquire About This Service</span>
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
              </div>
            </div>
          </Container>
        </section>

        {/* ==========================================================
            SERVICE CONTENT SECTIONS
        ========================================================== */}
        <section className="service-detail-body">
          <Container>
            <div className="detail-layout-grid">
              {/* Main Content Column */}
              <div className="detail-main-col">
                {/* 1. Overview */}
                <div className="content-card overview-card">
                  <h2 className="card-headline">Service Overview</h2>
                  <p className="card-prose">{service.overview}</p>
                </div>

                {/* 2. Business Challenges Addressed */}
                <div className="content-card challenges-card">
                  <div className="card-headline-group">
                    <FaExclamationCircle className="headline-icon warning" />
                    <h2 className="card-headline">Business Challenges Addressed</h2>
                  </div>
                  <ul className="challenges-list">
                    {service.challenges.map((challenge, idx) => (
                      <li key={idx} className="challenge-item">
                        <span className="bullet-indicator" />
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 3. What We Provide */}
                <div className="content-card provide-card">
                  <div className="card-headline-group">
                    <FaCheckCircle className="headline-icon success" />
                    <h2 className="card-headline">What We Provide</h2>
                  </div>
                  <ul className="provide-list">
                    {service.whatWeProvide.map((item, idx) => (
                      <li key={idx} className="provide-item">
                        <FaCheckCircle className="item-icon" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 4. Key Capabilities */}
                <div className="content-card capabilities-card">
                  <div className="card-headline-group">
                    <FaLayerGroup className="headline-icon primary" />
                    <h2 className="card-headline">Key Capabilities</h2>
                  </div>
                  <div className="capabilities-grid">
                    {service.capabilities.map((cap, idx) => (
                      <div key={idx} className="capability-box">
                        <span className="capability-dot" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 5. Technologies & Tools */}
                {service.technologies && service.technologies.length > 0 && (
                  <div className="content-card tech-card">
                    <div className="card-headline-group">
                      <FaTools className="headline-icon secondary" />
                      <h2 className="card-headline">Technologies & Tools</h2>
                    </div>
                    <div className="tech-badge-wrap">
                      {service.technologies.map((tech, idx) => (
                        <span key={idx} className="tech-badge">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar Column */}
              <aside className="detail-sidebar-col">
                {/* Enquire Quick Card */}
                <div className="sidebar-card enquiry-sidebar">
                  <h3>Ready to Start?</h3>
                  <p>
                    Connect with our engineering team to discuss your project
                    scope, timeline, and requirements.
                  </p>
                  <Button
                    variant="primary"
                    size="medium"
                    onClick={handleEnquire}
                    className="sidebar-enquire-btn"
                  >
                    <span>Enquire for {service.shortTitle}</span>
                    <FaArrowRight />
                  </Button>
                </div>

                {/* Key Offerings Quick List */}
                <div className="sidebar-card offerings-sidebar">
                  <h4>Service Offerings</h4>
                  <ul className="sidebar-offerings-list">
                    {service.showcase.map((item, idx) => (
                      <li key={idx}>
                        <FaCheckCircle className="check" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Related Services */}
                {service.relatedServices && (
                  <div className="sidebar-card related-sidebar">
                    <h4>Related Services</h4>
                    <div className="related-links-list">
                      {service.relatedServices.map((rel) => (
                        <Link
                          key={rel.id}
                          to={`/services/${rel.id}`}
                          className="related-service-link"
                        >
                          <span>{rel.title}</span>
                          <FaArrowRight className="arrow" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </aside>
            </div>
          </Container>
        </section>

        {/* Global CTA */}
        <CTA />
      </div>
    </>
  );
}

export default ServiceDetailPage;
