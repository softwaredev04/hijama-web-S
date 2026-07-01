import React from "react";

export default function TestimonialsSection({ testimonials }) {
  return (
    <section className="hn-section test-section">
      <span className="eyebrow eyebrow--coral">Student Voices</span>
      <h2 className="test-heading">
        What Students &amp; Clients <em>Say</em>
      </h2>
      <p className="test-sub">Real words from real people who've learned, booked, and grown with Hijama Nation.</p>
      <div className="test-grid">
        {testimonials.map((t, i) => (
          <div key={i} className="test-card show"
               style={{ animationDelay: `${0.1 + i * 0.15}s` }}>
            <span className="test-quote-mark">"</span>
            <p className="test-text">{t.text}</p>
            <div className="test-divider" />
            <p className="test-name">{t.name}</p>
            <p className="test-role">{t.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}