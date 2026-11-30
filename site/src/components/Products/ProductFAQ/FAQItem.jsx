import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";

function FAQItem({ id, number, question, answer, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const answerId = `product-faq-answer-${id}`;

  return (
    <div className={`service-faq-item ${open ? "active" : ""}`}>
      <button
        type="button"
        className="service-faq-question"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={answerId}
      >
        <span className="faq-num">{number}</span>
        <span className="faq-question-text">{question}</span>
        <span
          className={`faq-chevron-wrap ${open ? "rotated" : ""}`}
          aria-hidden="true"
        >
          <FaChevronDown />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={answerId}
            className="service-faq-answer-wrap"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="service-faq-answer">
              <p>{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default FAQItem;
