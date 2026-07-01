// src/components/HijamaCourse/CourseAtGlance.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function CourseAtGlance({ features, inView }) {
  return (
    <section className="hn-section cag-section">
      <style>{`
        .cag-section {
          position: relative;
          overflow: hidden;
          background: linear-gradient(180deg, #eefbf2 0%, #e3f8e9 100%);
          padding-left: 64px;
          padding-right: 64px;
        }

        @media (max-width: 860px) {
          .cag-section {
            padding-left: 24px;
            padding-right: 24px;
          }
        }

        .cag-glow {
          position: absolute;
          top: -10%;
          right: -8%;
          width: 26rem;
          height: 26rem;
          background: radial-gradient(circle, rgba(22,163,74,0.12) 0%, transparent 70%);
          pointer-events: none;
        }

        .cag-eyebrow-row {
          opacity: 0;
          transform: translateY(16px);
        }

        .cag-eyebrow-row.show {
          animation: cagFadeUp 0.6s cubic-bezier(0.22,1,0.36,1) forwards;
        }

        @keyframes cagFadeUp {
          to { opacity: 1; transform: translateY(0); }
        }

        .cag-heading {
          color: #0f2e1a;
        }

        .cag-grid {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 1fr;
          gap: 14px;
        }

        @media (min-width: 768px) {
          .cag-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (min-width: 1024px) {
          .cag-grid { grid-template-columns: repeat(3, 1fr); }
        }

        .cag-card {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 18px 20px;
          background: #ffffff;
          border: 1px solid rgba(22,163,74,0.12);
          border-radius: 14px;
          box-shadow: 0 4px 14px rgba(15,46,26,0.06);
          opacity: 0;
          transform: translateY(22px);
          transition: transform 0.35s cubic-bezier(0.22,1,0.36,1),
                      box-shadow 0.35s ease,
                      border-color 0.35s ease,
                      background 0.35s ease;
        }

        .cag-card.show {
          animation: cagCardIn 0.6s cubic-bezier(0.22,1,0.36,1) forwards;
        }

        @keyframes cagCardIn {
          to { opacity: 1; transform: translateY(0); }
        }

        .cag-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 32px rgba(15,46,26,0.14);
          border-color: rgba(22,163,74,0.4);
          background: #f6fdf8;
        }

        .cag-card-icon {
          flex-shrink: 0;
          width: 34px;
          height: 34px;
          border-radius: 999px;
          background: rgba(22,163,74,0.1);
          color: #16a34a;
          font-size: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.35s cubic-bezier(0.22,1,0.36,1), background 0.35s ease;
        }

        .cag-card:hover .cag-card-icon {
          transform: scale(1.12) rotate(8deg);
          background: rgba(22,163,74,0.18);
        }

        .cag-card-label {
          color: #1c3826;
          font-size: 14.5px;
          font-weight: 450;
        }

        .cag-cta-row {
          margin-top: 40px;
          text-align: left;
          opacity: 0;
          transform: translateY(16px);
        }

        .cag-cta-row.show {
          animation: cagFadeUp 0.6s cubic-bezier(0.22,1,0.36,1) forwards;
          animation-delay: 0.15s;
        }

        .cag-cta {
          display: inline-block;
          background: #16a34a;
          color: #ffffff;
          border: 1px solid #16a34a;
          padding: 13px 30px;
          border-radius: 999px;
          font-weight: 600;
          font-size: 14.5px;
          transition: background 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
          box-shadow: 0 10px 24px rgba(22,163,74,0.25);
        }

        .cag-cta:hover {
          background: #128a3e;
          transform: translateY(-2px);
          box-shadow: 0 14px 30px rgba(22,163,74,0.35);
        }

        @media (prefers-reduced-motion: reduce) {
          .cag-eyebrow-row, .cag-card, .cag-cta-row {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="cag-glow" />

      <div className={`cag-eyebrow-row ${inView ? "show" : ""}`}>
        <span className="eyebrow eyebrow--green">At a Glance</span>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif cag-heading leading-tight mb-10">
          Course <span className="text-green-600">at a Glance</span>
        </h2>
      </div>

      <div className="cag-grid">
        {features.map((item, idx) => (
          <div
            key={idx}
            className={`cag-card ${inView ? "show" : ""}`}
            style={{ animationDelay: `${0.1 + idx * 0.06}s` }}
          >
            <span className="cag-card-icon">✦</span>
            <span className="cag-card-label">{item}</span>
          </div>
        ))}
      </div>

      <div className={`cag-cta-row ${inView ? "show" : ""}`}>
        <Link to="/courses/curriculum" className="cag-cta">
          View Full Course Curriculum →
        </Link>
      </div>
    </section>
  );
}