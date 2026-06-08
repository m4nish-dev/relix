import { useState } from "react";

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="faq-item">

      <div
        className="faq-question"
        onClick={() => setOpen(!open)}
      >
        <h4>{question}</h4>

        <span>
          {open ? "−" : "⌄"}
        </span>
      </div>

      {open && (
        <div className="faq-answer">
          <p>{answer}</p>
        </div>
      )}

    </div>
  );
}

export default FAQItem;