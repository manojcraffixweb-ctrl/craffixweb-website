import "./CareersFAQ.css";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiHelpCircle, FiArrowRight } from "react-icons/fi";

import faqData from "./faqData";
import FAQItem from "./FAQItem";

function CareersFAQ() {
  return (
    <section className="careers-faq">
      <div className="cfaq-container">
        <div className="cfaq-grid">
          {/* LEFT SIDE */}
          <motion.div
            className="cfaq-left"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <span className="cfaq-eyebrow">
              <FiHelpCircle />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </span>

            <h2>
              Questions? We&apos;ve
              <br />
              <span className="cfaq-title-gradient">Got Answers.</span>
            </h2>

            <p className="cfaq-desc">
              Find clear answers about careers, internships, future
              opportunities and joining our team.
            </p>

            <Link to="/contact" className="cfaq-cta-link">
              <span>Still have questions? Let&apos;s talk</span>
              <FiArrowRight />
            </Link>
          </motion.div>

          {/* RIGHT SIDE: SIX FAQ ACCORDION QUESTIONS */}
          <div className="cfaq-right">
            <div className="career-faq-wrapper">
              {faqData.map((item, idx) => (
                <FAQItem
                  key={item.id}
                  number={String(idx + 1).padStart(2, "0")}
                  question={item.question}
                  answer={item.answer}
                  defaultOpen={idx === 0}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CareersFAQ;
