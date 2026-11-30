import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`portfolio-faq-item ${open ? "active" : ""}`}>
      <button
        className="portfolio-faq-question"
        onClick={() => setOpen(!open)}
      >
        <span>{question}</span>
        {open ? <FaChevronUp /> : <FaChevronDown />}
      </button>

      {open && (
        <div className="portfolio-faq-answer">
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}

export default FAQItem;