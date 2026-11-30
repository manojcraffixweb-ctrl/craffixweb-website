import "./ServicesHero.css";
import Container from "../../common/Container/Container";
import { motion } from "framer-motion";
import {
  FaGlobe,
  FaMobileAlt,
  FaRobot,
  FaServer,
  FaArrowRight,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function ServicesHero() {

  const navigate = useNavigate();

  return (

    <section className="services-hero">

      <Container>

        <div className="services-hero-wrapper">

          <motion.div
            className="services-content"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
          >

            <span className="hero-tag">
              OUR SERVICES
            </span>

            <h1>
              Building Digital Products
              <span> That Scale Businesses</span>
            </h1>

            <p>
              From websites and enterprise applications to AI-powered
              platforms, CraffixWeb Technologies helps businesses
              transform ideas into secure, scalable and future-ready
              digital products.
            </p>

            <div className="hero-buttons">

              <button
                className="primary-btn"
                onClick={() => navigate("/services")}
              >
                Explore Services
              </button>

              <button
                className="secondary-btn"
                onClick={() => navigate("/book-consultation")}
              >
                Book Consultation
                <FaArrowRight />
              </button>

            </div>

          </motion.div>

          <motion.div
            className="services-preview"
            initial={{ opacity: 0, scale: .9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: .8 }}
          >

            <div className="preview-card website">
              <FaGlobe />
              <h4>Web Development</h4>
            </div>

            <div className="preview-card mobile">
              <FaMobileAlt />
              <h4>Mobile Apps</h4>
            </div>

            <div className="preview-card ai">
              <FaRobot />
              <h4>AI Solutions</h4>
            </div>

            <div className="preview-card enterprise">
              <FaServer />
              <h4>Enterprise Software</h4>
            </div>

          </motion.div>

        </div>

      </Container>

    </section>

  );

}

export default ServicesHero;