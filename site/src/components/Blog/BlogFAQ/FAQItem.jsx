import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`blog-faq-item ${open ? "active" : ""}`}>
      <button
        className="blog-faq-question"
        onClick={() => setOpen(!open)}
      >
        <span>{question}</span>

        {open ? <FaChevronUp /> : <FaChevronDown />}
      </button>

      {open && (
        <div className="blog-faq-answer">
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}

export default FAQItem;