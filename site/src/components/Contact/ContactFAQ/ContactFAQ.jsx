import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import "./ContactFAQ.css";

import Container from "../../common/Container/Container";
import faqData from "./faqData";
import FAQItem from "./FAQItem";

function ContactFAQ() {
  const [openId, setOpenId] = useState(faqData[0]?.id ?? null);
  const navigate = useNavigate();

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="contact-faq">
      {/* Ambient Background Lighting */}
      <div className="cfaq-bg" aria-hidden="true">
        <div className="cfaq-glow cfaq-glow--top-left" />
        <div className="cfaq-glow cfaq-glow--bottom-left" />
        <div className="cfaq-glow cfaq-glow--bottom-right" />
      </div>

      <Container>
        <div className="cfaq-grid">
          {/* LEFT SIDE – FAQ INTRODUCTION */}
          <div className="cfaq-intro">
            <div className="cfaq-badge">
              <span className="cfaq-badge-dot" aria-hidden="true" />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </div>

            <h2 className="cfaq-heading">
              Questions? We&apos;ve
              <br />
              <span className="cfaq-heading-highlight">Got Answers.</span>
            </h2>

            <p className="cfaq-description">
              Find clear answers about working with CraffixWeb Technologies.
            </p>

            <div className="cfaq-info-card">
              <div className="cfaq-info-dots" aria-hidden="true">
                <span className="cfaq-dot cfaq-dot--cyan" />
                <span className="cfaq-dot cfaq-dot--sky" />
                <span className="cfaq-dot cfaq-dot--blue" />
                <span className="cfaq-dot cfaq-dot--violet" />
              </div>
              <p className="cfaq-info-text">
                Quick Answers • Project Guidance • Support
              </p>
            </div>

            <button
              type="button"
              className="cfaq-cta"
              onClick={() => navigate("/book-consultation")}
            >
              <span>Still have questions? Let&apos;s talk.</span>
              <FaArrowRight className="cfaq-cta-arrow" />
            </button>
          </div>

          {/* RIGHT SIDE – FAQ ACCORDION */}
          <div className="contact-faq-wrapper">
            {faqData.map((item, index) => (
              <FAQItem
                key={item.id}
                number={String(index + 1).padStart(2, "0")}
                question={item.question}
                answer={item.answer}
                isOpen={openId === item.id}
                onToggle={() => handleToggle(item.id)}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ContactFAQ;
