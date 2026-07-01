// src/components/HijamaCourse/FAQ.jsx
import React, { useState } from "react";

export default function FAQ({ faqs, inView }) {
  const [openIndex, setOpenIndex] = useState(null);
  const toggle = (idx) => setOpenIndex(openIndex === idx ? null : idx);

  return (
    <section className="hn-section bg-white">
      <div className={`reveal ${inView ? "show" : ""}`}>
        <span className="eyebrow eyebrow--green">FAQ</span>
        <h2 className="faq-heading">
          Frequently Asked <em>Questions</em>
        </h2>
        <p className="faq-sub">Find answers to common questions about the Hijama course.</p>
        <div className="faq-list">
          {faqs.map((faq, idx) => (
            <div key={idx} className={`faq-item ${inView ? "show" : ""}`} style={{ animationDelay: `${idx * 0.04}s` }}>
              <button
                className={`faq-btn ${openIndex === idx ? "faq-btn--open" : ""}`}
                onClick={() => toggle(idx)}
              >
                <span>{faq.q}</span>
                <span className={`faq-chevron ${openIndex === idx ? "faq-chevron--open" : ""}`}>▼</span>
              </button>
              <div className={`faq-body ${openIndex === idx ? "faq-body--open" : ""}`}>
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}