import { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";

function FAQItem({ number, question, answer, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={`career-faq-item ${open ? "active" : ""}`}>
      <button
        type="button"
        className="career-faq-question"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
      >
        <span className="career-faq-q-left">
          <span className="career-faq-num">{number}</span>
          <span className="career-faq-q-text">{question}</span>
        </span>
        <span className="career-faq-toggle" aria-hidden="true">
          {open ? <FiMinus /> : <FiPlus />}
        </span>
      </button>

      {open && (
        <div className="career-faq-answer">
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}

export default FAQItem;
