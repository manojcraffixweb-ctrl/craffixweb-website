import { useParams, useNavigate, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCheckCircle,
  FaExclamationCircle,
  FaTools,
  FaEnvelope,
  FaCalendarAlt,
  FaLayerGroup
} from "react-icons/fa";

import Container from "../../components/common/Container/Container";
import Button from "../../components/common/Button/Button";
import { worksProducts } from "../../data/worksData";
import CTA from "../../components/CTA/CTA";
import "./ProductDetailPage.css";

function ProductDetailPage() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const product = worksProducts.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="product-detail-notfound">
        <Container>
          <div className="notfound-box">
            <h2>Product Not Found</h2>
            <p>
              The product you are looking for could not be found or may have been
              updated.
            </p>
            <Button
              variant="primary"
              size="medium"
              onClick={() => navigate("/works")}
            >
              <FaArrowLeft />
              <span>Back to Works</span>
            </Button>
          </div>
        </Container>
      </div>
    );
  }

  const IconComponent = product.icon;

  const handleEnquire = () => {
    navigate("/contact", {
      state: { product: product.name }
    });
  };

  return (
    <>
      <Helmet>
        <title>{product.name} | CraffixWeb Works</title>
        <meta name="description" content={product.shortDescription} />
      </Helmet>

      <div className="product-detail-page">
        {/* ==========================================================
            HERO
        ========================================================== */}
        <section className="product-detail-hero">
          <div className="hero-glow hero-glow-1" aria-hidden="true" />
          <div className="hero-glow hero-glow-2" aria-hidden="true" />

          <Container>
            <div className="product-hero-wrap">
              {/* Back link */}
              <Link to="/works" className="back-to-works-link">
                <FaArrowLeft />
                <span>All Works & Products</span>
              </Link>

              <div className="hero-badge-row">
                <div className="product-icon-badge">
                  <IconComponent />
                </div>
                <span className="badge category-pill">{product.category}</span>
                <span className="badge status-pill">{product.status}</span>
              </div>

              <motion.h1
                className="product-detail-title"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                {product.name}
              </motion.h1>

              <p className="product-detail-tagline">{product.tagline}</p>

              <motion.p
                className="product-detail-lead"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                {product.shortDescription}
              </motion.p>

              <div className="product-hero-cta-row">
                <Button
                  variant="primary"
                  size="large"
                  onClick={handleEnquire}
                >
                  <FaEnvelope />
                  <span>Enquire About {product.name}</span>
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
            PRODUCT DETAILS CONTENT
        ========================================================== */}
        <section className="product-detail-body">
          <Container>
            <div className="product-body-grid">
              {/* Main Column */}
              <div className="product-main-col">
                {/* 1. Preview Banner */}
                {product.image && (
                  <div className="product-preview-card">
                    <img
                      src={product.image}
                      alt={`${product.name} Preview`}
                      className="product-preview-img"
                    />
                    <div className="preview-caption">
                      <span>{product.name} Solution Interface & Architecture</span>
                    </div>
                  </div>
                )}

                {/* 2. Overview */}
                <div className="product-info-card">
                  <h2 className="info-card-heading">Product Overview</h2>
                  <p className="info-card-text">{product.overview}</p>
                </div>

                {/* 3. Problem It Addresses */}
                <div className="product-info-card problem-card">
                  <div className="heading-with-icon">
                    <FaExclamationCircle className="prob-ico" />
                    <h2 className="info-card-heading">Problem It Addresses</h2>
                  </div>
                  <p className="info-card-text">{product.problem}</p>
                </div>

                {/* 4. Main Features */}
                <div className="product-info-card features-card">
                  <div className="heading-with-icon">
                    <FaCheckCircle className="feat-ico" />
                    <h2 className="info-card-heading">Main Features</h2>
                  </div>
                  <div className="features-columns">
                    {product.mainFeatures.map((feat, idx) => (
                      <div key={idx} className="feature-check-item">
                        <FaCheckCircle className="check-bullet" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 5. Product Capabilities */}
                <div className="product-info-card capabilities-card">
                  <div className="heading-with-icon">
                    <FaLayerGroup className="cap-ico" />
                    <h2 className="info-card-heading">Product Capabilities</h2>
                  </div>
                  <ul className="capabilities-bullet-list">
                    {product.capabilities.map((cap, idx) => (
                      <li key={idx}>
                        <span className="dot" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 6. Technology Stack */}
                {product.technologies && product.technologies.length > 0 && (
                  <div className="product-info-card tech-card">
                    <div className="heading-with-icon">
                      <FaTools className="tech-ico" />
                      <h2 className="info-card-heading">Technology Stack</h2>
                    </div>
                    <div className="tech-stack-wrap">
                      {product.technologies.map((tech, idx) => (
                        <span key={idx} className="tech-pill-badge">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar Column */}
              <aside className="product-sidebar-col">
                <div className="sidebar-action-card">
                  <h3>Interested in {product.name}?</h3>
                  <p>
                    Discover how {product.name} can streamline your
                    organization&apos;s operations or discuss customization
                    options.
                  </p>
                  <Button
                    variant="primary"
                    size="medium"
                    onClick={handleEnquire}
                    className="sidebar-cta-btn"
                  >
                    <span>Enquire About {product.name}</span>
                    <FaArrowRight />
                  </Button>
                </div>

                {/* Other Works */}
                <div className="sidebar-action-card other-works-card">
                  <h4>Other CraffixWeb Works</h4>
                  <div className="other-works-list">
                    {worksProducts
                      .filter((p) => p.id !== product.id)
                      .map((p) => (
                        <Link
                          key={p.id}
                          to={`/works/${p.id}`}
                          className="other-work-item"
                        >
                          <div className="other-work-text">
                            <strong>{p.name}</strong>
                            <span>{p.category}</span>
                          </div>
                          <FaArrowRight className="other-work-arrow" />
                        </Link>
                      ))}
                  </div>
                </div>
              </aside>
            </div>
          </Container>
        </section>

        {/* CTA */}
        <CTA />
      </div>
    </>
  );
}

export default ProductDetailPage;
