import { FaArrowRight, FaWhatsapp, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import "./CTA.css";

import Container from "../common/Container/Container";

function CTA() {
  return (
    <section className="cta-section">
      <Container>
        <div className="cta-card">

          <span className="cta-tag">
            LET'S BUILD SOMETHING AMAZING
          </span>

          <h2>
            Ready to Transform Your Business
            <br />
            with Modern Digital Solutions?
          </h2>

          <p>
            Whether you need a business website, enterprise software,
            AI-powered solution, or a custom application, our team is ready
            to bring your ideas to life.
          </p>

          <div className="cta-buttons">

            <a href="/contact" className="btn-primary">
              Get Free Consultation
              <FaArrowRight />
            </a>

            <a
              href="https://wa.me/919489019726"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <FaWhatsapp />
              WhatsApp
            </a>

            <a
              href="tel:+919489019726"
              className="btn-secondary"
            >
              <FaPhoneAlt />
              Call
            </a>

            <a
              href="mailto:info.craffix@gmail.com"
              className="btn-secondary"
            >
              <FaEnvelope />
              Email
            </a>

          </div>

        </div>
      </Container>
    </section>
  );
}

export default CTA;