import React from "react";
import { Link } from "react-router-dom";

export default function FinalCTASection({ inView }) {
  return (
    <>
      <style>{`
        .cta-btn-outline {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 12px 28px;
          border: 2px solid #4ade80;
          color: #ffffff;
          font-weight: 600;
          font-size: 14px;
          border-radius: 9999px;
          text-decoration: none;
          background: transparent;
          transition: all 0.3s ease;
          min-width: 140px;
          gap: 8px;
        }
        .cta-btn-outline:hover {
          background: #4ade80;
          color: #1a2e1a;
          transform: translateY(-2px);
          box-shadow: 0 8px 20px -8px rgba(74,222,128,0.35);
        }
        .cta-btn-outline svg {
          transition: transform 0.3s ease;
        }
        .cta-btn-outline:hover svg {
          transform: translateX(4px);
        }
        @media (max-width: 640px) {
          .cta-btn-outline {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>

      <section className="hn-section cta-section">
        <div className="cta-orb cta-orb-1" />
        <div className="cta-orb cta-orb-2" />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div className={`reveal ${inView ? "show" : ""}`}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: "24px" }}>
              <span className="cta-label">✦ Start Your Journey</span>
            </div>
            <h2 className="cta-heading">
              Start Your Hijama Journey<br />
              with <em>Confidence</em>
            </h2>
            <p className="cta-body">
              Whether you want to learn Hijama, book cupping therapy, or connect with certified practitioners
              Hijama Nation gives you a trusted place to begin.
            </p>
            <div className="cta-btns" style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "center" }}>
              <Link to="/apply" className="cta-btn-outline">
                Apply for Course
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link to="/book-treatment" className="cta-btn-outline">
                Book Treatment
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link to="/practitioners/certified" className="cta-btn-outline">
                Find Practitioners
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}