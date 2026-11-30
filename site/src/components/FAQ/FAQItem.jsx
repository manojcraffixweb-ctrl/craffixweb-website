import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuChevronDown } from "react-icons/lu";

function FAQItem({ id, number, question, answer, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const answerId = `home-faq-answer-${id}`;

  return (
    <div className={`home-faq-item ${open ? "active" : ""}`}>
      <button
        type="button"
        className="home-faq-question"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={answerId}
      >
        <span className="home-faq-num">{number}</span>
        <span className="home-faq-q-text">{question}</span>
        <span
          className={`home-faq-chevron ${open ? "rotated" : ""}`}
          aria-hidden="true"
        >
          <LuChevronDown />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={answerId}
            className="home-faq-answer-wrap"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="home-faq-answer">
              <p>{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default FAQItem;
