import { AnimatePresence, motion } from "framer-motion";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

function FAQItem({ number, question, answer, isOpen, onToggle }) {
  return (
    <div className={`contact-faq-item ${isOpen ? "active" : ""}`}>
      <button
        type="button"
        className="contact-faq-question"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="contact-faq-q-left">
          <span className="contact-faq-number">{number}</span>
          <span className="contact-faq-q-text">{question}</span>
        </span>

        <span className="contact-faq-toggle-btn" aria-hidden="true">
          {isOpen ? <FaChevronUp /> : <FaChevronDown />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            className="contact-faq-answer-wrap"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <div className="contact-faq-answer">
              <p>{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default FAQItem;
