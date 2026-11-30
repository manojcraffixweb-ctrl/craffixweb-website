import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LuArrowRight } from "react-icons/lu";
import Container from "../common/Container/Container";
import faqData from "./faqData";
import FAQItem from "./FAQItem";
import "./FAQ.css";

function FAQ() {
  return (
    <section className="home-faq-section" id="home-faq">
      <div className="home-faq-ambient" aria-hidden="true" />

      <Container>
        <div className="home-faq-grid">
          {/* LEFT COLUMN: FAQ INTRODUCTION */}
          <motion.div
            className="home-faq-intro"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <span className="home-faq-pill">
              <span className="home-faq-pill-dot" aria-hidden="true" />
              FREQUENTLY ASKED QUESTIONS
            </span>

            <h2 className="home-faq-heading">
              Questions? We&apos;ve
              <br />
              <span className="home-faq-accent">Got Answers.</span>
            </h2>

            <p className="home-faq-desc">
              Find clear answers about our software products, customization,
              deployment, and ongoing support.
            </p>

            <div className="home-faq-info-panel" aria-hidden="true">
              <div className="home-faq-accent-line" />
              <div className="home-faq-dots">
                <span />
                <span className="active" />
                <span />
                <span className="active" />
                <span />
              </div>
              <span className="home-faq-info-text">
                Transparent Delivery - Technical Clarity.
              </span>
            </div>

            <Link to="/contact" className="home-faq-cta">
              <span>Still have questions? Let&apos;s talk.</span>
              <LuArrowRight className="home-faq-cta-arrow" />
            </Link>
          </motion.div>

          {/* RIGHT COLUMN: NUMBERED ACCORDION */}
          <motion.div
            className="home-faq-accordion-col"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <div className="home-faq-list">
              {faqData.map((faq, index) => (
                <FAQItem
                  key={faq.id}
                  id={faq.id}
                  number={String(index + 1).padStart(2, "0")}
                  question={faq.question}
                  answer={faq.answer}
                  defaultOpen={index === 0}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default FAQ;
