import React from "react";
import { Link } from "react-router-dom";

export default function WhatIsIncluded({ inclusions, inView }) {
  return (
    <section className="hn-section wi-section">
      <style>{`
        .wi-section {
          position: relative;
          overflow: hidden;
          background: radial-gradient(circle at 80% 20%, rgba(34,197,94,0.15) 0%, transparent 50%),
                      linear-gradient(180deg, #0a0f1a 0%, #0c1422 100%);
          padding: 80px 64px;
        }

        @media (max-width: 768px) {
          .wi-section { padding: 56px 24px; }
        }

        /* ── Bomb burst effect (background) ────────────────────────────── */
        .wi-burst {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          background: radial-gradient(circle, rgba(34,197,94,0.2) 0%, transparent 70%);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          z-index: 0;
          pointer-events: none;
          transition: width 1.2s cubic-bezier(0.22, 1, 0.36, 1),
                      height 1.2s cubic-bezier(0.22, 1, 0.36, 1),
                      opacity 1.2s ease;
          opacity: 0;
        }

        .wi-burst.active {
          width: 120vw;
          height: 120vw;
          opacity: 1;
        }

        /* ── Content ──────────────────────────────────────────────────────── */
        .wi-content {
          position: relative;
          z-index: 1;
        }

        .wi-header {
          opacity: 0;
          transform: translateY(30px) scale(0.95);
          transition: all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .wi-header.active {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        .wi-header .eyebrow {
          display: inline-block;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #22c55e;
          background: rgba(34,197,94,0.15);
          padding: 4px 16px;
          border-radius: 999px;
          margin-bottom: 16px;
        }

        .wi-header h2 {
          color: #fff;
          font-family: Georgia, serif;
          line-height: 1.2;
        }

        .wi-header h2 .text-green-500 {
          color: #22c55e;
        }

        .wi-header p {
          color: rgba(255,255,255,0.75);
          max-width: 640px;
          line-height: 1.6;
        }

        /* ── Grid ─────────────────────────────────────────────────────────── */
        .wi-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 20px;
          margin-top: 40px;
        }

        /* ── Card (bomb pop) ────────────────────────────────────────────── */
        .wi-card {
          position: relative;
          background: rgba(255,255,255,0.04);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 16px;
          padding: 24px 20px;
          display: flex;
          align-items: flex-start;
          gap: 16px;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.35s ease,
                      box-shadow 0.35s ease,
                      background 0.35s ease;
          opacity: 0;
          transform: scale(0.6) rotate(-8deg);
          transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1),
                      opacity 0.6s ease,
                      border-color 0.3s ease,
                      box-shadow 0.3s ease,
                      background 0.3s ease;
          will-change: transform, opacity;
        }

        .wi-card.active {
          opacity: 1;
          transform: scale(1) rotate(0deg);
        }

        .wi-card:hover {
          transform: translateY(-6px) scale(1.02);
          border-color: rgba(34,197,94,0.4);
          box-shadow: 0 20px 40px rgba(0,0,0,0.5);
          background: rgba(34,197,94,0.08);
        }

        .wi-card-icon {
          flex-shrink: 0;
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: rgba(34,197,94,0.15);
          border: 1px solid rgba(34,197,94,0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          color: #4ade80;
          transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .wi-card:hover .wi-card-icon {
          transform: scale(1.2) rotate(10deg);
        }

        .wi-card-text {
          color: rgba(255,255,255,0.85);
          font-size: 14.5px;
          line-height: 1.5;
        }

        /* ── CTA button ───────────────────────────────────────────────────── */
        .wi-cta-wrap {
          margin-top: 48px;
          text-align: center;
        }

        .wi-cta {
          display: inline-block;
          padding: 14px 40px;
          border-radius: 999px;
          font-weight: 600;
          font-size: 15px;
          text-decoration: none;
          color: #fff;
          background: linear-gradient(135deg, #22c55e, #16a34a);
          box-shadow: 0 8px 32px rgba(34,197,94,0.3);
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
                      box-shadow 0.3s ease;
          border: none;
          cursor: pointer;
        }

        .wi-cta:hover {
          transform: scale(1.05);
          box-shadow: 0 12px 40px rgba(34,197,94,0.5);
        }

        /* ── Reduced motion ──────────────────────────────────────────────── */
        @media (prefers-reduced-motion: reduce) {
          .wi-burst.active {
            transition: none;
            width: 0;
            height: 0;
            opacity: 0;
          }
          .wi-header,
          .wi-card {
            transition: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* ── Bomb burst overlay ───────────────────────────────────────────── */}
      <div className={`wi-burst ${inView ? "active" : ""}`} />

      <div className="wi-content">
        <div className={`wi-header ${inView ? "active" : ""}`}>
          <span className="eyebrow">💥 Included</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif leading-tight mb-4">
            What Is Included in the <span className="text-green-500">Course</span>?
          </h2>
          <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-3xl">
            The course includes structured learning and support to help students understand Hijama properly.
          </p>
          <p className="text-white/60 text-sm md:text-base leading-relaxed max-w-3xl mt-2">
            Course features may include:
          </p>
        </div>

        <div className="wi-grid">
          {inclusions.map((item, idx) => (
            <div
              key={idx}
              className={`wi-card ${inView ? "active" : ""}`}
              style={{ transitionDelay: `${0.08 * (idx + 1)}s` }}
            >
              <span className="wi-card-icon">✦</span>
              <span className="wi-card-text">{item}</span>
            </div>
          ))}
        </div>

        <div className="wi-cta-wrap">
          <Link to="/courses/fees" className="wi-cta">
            See What Is Included →
          </Link>
        </div>
      </div>
    </section>
  );
}