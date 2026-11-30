import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import "./BlogFAQ.css";

import Container from "../../common/Container/Container";
import faqData from "./faqData";

function BlogFAQ() {
  // State for single open accordion (null or item.id)
  const [openId, setOpenId] = useState(null);

  const toggleFAQ = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  // Split into two balanced columns: 3 items in col 1, 3 in col 2
  const firstColItems = faqData.slice(0, 3);
  const secondColItems = faqData.slice(3, 6);

  const renderCard = (item, index) => {
    const isOpen = openId === item.id;
    // Format index as 01 to 06
    const numberLabel = String(item.id || index + 1).padStart(2, "0");

    return (
      <div
        key={item.id}
        className={`faq-accordion-card ${isOpen ? "open" : ""}`}
      >
        <button
          type="button"
          className="faq-card-header"
          onClick={() => toggleFAQ(item.id)}
          aria-expanded={isOpen}
          aria-controls={`faq-answer-${item.id}`}
        >
          <div className="faq-question-wrap">
            <span className="faq-number-badge">{numberLabel}</span>
            <span className="faq-question-text">{item.question}</span>
          </div>

          <span className="faq-toggle-icon" aria-hidden="true">
            {isOpen ? <FaMinus /> : <FaPlus />}
          </span>
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={`faq-answer-${item.id}`}
              className="faq-card-body"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: "easeInOut" }}
            >
              <div className="faq-answer-inner">
                <p>{item.answer}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <section className="blog-faq-section" id="faq-section">
      <Container>
        <div className="blog-faq-container">
          {/* Section Header */}
          <div className="blog-faq-header">
            <span className="faq-eyebrow-tag">HELP CENTER</span>
            <h2 className="faq-main-heading">Frequently Asked Questions</h2>
            <p className="faq-sub-heading">
              Everything you need to know about our technology insights,
              articles and knowledge resources.
            </p>
          </div>

          {/* Two-Column Accordion Grid */}
          <div className="faq-two-col-grid">
            <div className="faq-grid-col">
              {firstColItems.map((item, idx) => renderCard(item, idx))}
            </div>
            <div className="faq-grid-col">
              {secondColItems.map((item, idx) => renderCard(item, idx + 3))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default BlogFAQ;
