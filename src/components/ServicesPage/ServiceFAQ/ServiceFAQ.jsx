import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import Container from "../../common/Container/Container";
import faqData from "./faqData";
import FAQItem from "./FAQItem";
import "./ServiceFAQ.css";

function ServiceFAQ() {
  return (
    <section className="service-faq" id="service-faq">
      <div className="faq-ambient-glow" aria-hidden="true" />

      <Container>
        <div className="faq-two-col-grid">
          {/* LEFT COLUMN: INTRODUCTION, TECH MOTIF & CONTACT CTA */}
          <motion.div
            className="faq-intro-col"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
          >
            <span className="faq-eyebrow">
              <span className="faq-eyebrow-dot" aria-hidden="true" />
              FREQUENTLY ASKED QUESTIONS
            </span>

            <h2 className="faq-main-heading">
              Questions? We&apos;ve Got{" "}
              <span className="faq-heading-accent">Answers.</span>
            </h2>

            <p className="faq-supporting-desc">
              Find clear answers about our engineering timelines, custom
              software capabilities, modern tech stack, and post-launch support.
            </p>

            {/* Subtle Decorative Technology Graphic */}
            <div className="faq-tech-motif" aria-hidden="true">
              <div className="motif-accent-line" />
              <div className="motif-grid-dots">
                <span />
                <span className="active" />
                <span />
                <span />
                <span className="active" />
                <span />
              </div>
              <span className="motif-caption">
                Transparent Delivery &bull; Technical Clarity
              </span>
            </div>

            {/* Small Contact CTA */}
            <div className="faq-cta-wrap">
              <Link to="/contact" className="faq-contact-cta">
                <span>Still have questions? Let&apos;s talk.</span>
                <FaArrowRight className="faq-cta-arrow" />
              </Link>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: COMPACT NUMBERED ACCORDION */}
          <motion.div
            className="faq-accordion-col"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <div className="service-faq-list">
              {faqData.map((item, index) => (
                <FAQItem
                  key={item.id}
                  id={item.id}
                  number={String(index + 1).padStart(2, "0")}
                  question={item.question}
                  answer={item.answer}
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

export default ServiceFAQ;
