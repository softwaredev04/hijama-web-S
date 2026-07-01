import React from "react";
import { Link } from "react-router-dom";

export default function ResourcesSection({ resources, inView }) {
  const styles = `
    @keyframes bombText {
      0% { transform: scale(0.85) translateY(24px); opacity: 0; }
      60% { transform: scale(1.03) translateY(-3px); opacity: 1; }
      100% { transform: scale(1) translateY(0); opacity: 1; }
    }

    @keyframes bombPill {
      0% { transform: scale(0.4) rotate(-10deg); opacity: 0; }
      55% { transform: scale(1.12) rotate(4deg); opacity: 1; }
      75% { transform: scale(0.96) rotate(-1.5deg); }
      100% { transform: scale(1) rotate(0deg); opacity: 1; }
    }

    @keyframes arrowSlide {
      0%, 100% { transform: translateX(0); }
      50% { transform: translateX(5px); }
    }

    .res-section {
      position: relative;
      overflow: hidden;
      background: #1a2e1a;           /* ← dark green background */
    }

    /* Glow changed to a subtle green tone */
    .res-bg-glow {
      position: absolute;
      top: -20%;
      right: -8%;
      width: 32rem;
      height: 32rem;
      background: radial-gradient(circle, rgba(74,222,128,0.08) 0%, transparent 70%);
      pointer-events: none;
      z-index: 0;
    }

    .res-section .reveal { opacity: 0; }
    .res-section .reveal.show {
      animation: bombText 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
    }

    .res-heading {
      font-size: clamp(30px, 3.8vw, 46px);
      font-weight: 800;
      color: #ffffff;               /* white heading */
      line-height: 1.15;
      margin: 10px 0 0;
    }

    .res-heading em {
      font-style: italic;
      color: #4ade80;               /* green accent */
    }

    .res-body {
      font-size: 16px;
      line-height: 1.7;
      color: rgba(255,255,255,0.7); /* light text */
      max-width: 540px;
      margin: 14px 0 0;
    }

    /* ─── Grid: 4 columns ─── */
    .res-grid {
      position: relative;
      z-index: 1;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 14px;
      margin-top: 36px;
    }

    /* Responsive: 2 columns on tablets */
    @media (max-width: 880px) {
      .res-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    /* Responsive: 1 column on phones */
    @media (max-width: 520px) {
      .res-grid {
        grid-template-columns: 1fr;
      }
    }

    .res-pill {
      opacity: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      background: rgba(255,255,255,0.08);  /* glass effect – dark pill */
      border: 1.5px solid rgba(255,255,255,0.12);
      color: #ffffff;                       /* white text */
      font-size: 14.5px;
      font-weight: 600;
      padding: 13px 22px;
      text-decoration: none;
      backdrop-filter: blur(4px);
      box-shadow: 0 2px 6px rgba(0,0,0,0.2);
      transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1),
                  background 0.3s ease,
                  border-color 0.3s ease,
                  color 0.3s ease,
                  box-shadow 0.3s ease;
      text-align: center;
      width: 100%;
    }

    .res-pill.show {
      animation: bombPill 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
    }

    .res-pill::after {
      content: "→";
      opacity: 0;
      transform: translateX(-6px);
      transition: opacity 0.3s ease, transform 0.3s ease;
      font-weight: 700;
    }

    .res-pill:hover {
      background: #ffffff;                 /* turn white on hover */
      border-color: #ffffff;
      color: #1a2e1a;                      /* dark text on hover */
      transform: translateY(-4px) scale(1.04) rotate(-1deg);
      box-shadow: 0 16px 28px -12px rgba(0,0,0,0.5);
    }

    .res-pill:hover::after {
      opacity: 1;
      transform: translateX(0);
    }

    .res-foot {
      margin-top: 32px;
      opacity: 0;
    }
    .res-foot.show {
      animation: bombText 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
    }

    .res-foot-link {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 15px;
      font-weight: 700;
      color: #4ade80;               /* green accent link */
      text-decoration: none;
      padding-bottom: 3px;
      border-bottom: 2px solid rgba(74,222,128,0.3);
      transition: border-color 0.3s ease, gap 0.3s ease;
    }

    .res-foot-link:hover {
      border-color: #4ade80;
      gap: 12px;
    }

    .res-foot-link span {
      display: inline-block;
      transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1);
    }

    .res-foot-link:hover span {
      animation: arrowSlide 0.7s ease-in-out infinite;
    }

    @media (prefers-reduced-motion: reduce) {
      .res-section .reveal,
      .res-pill,
      .res-foot,
      .res-foot-link span {
        animation: none !important;
        transition: none !important;
        opacity: 1 !important;
      }
    }
  `;

  return (
    <section className="hn-section res-section">
      <style>{styles}</style>
      <div className="res-bg-glow" />

      <span className={`eyebrow eyebrow--coral reveal ${inView ? "show" : ""}`}>
        Knowledge Hub
      </span>
      <h2 className={`res-heading reveal ${inView ? "show" : ""}`} style={{ animationDelay: "0.08s" }}>
        Helpful <em>Resources</em>
      </h2>
      <p className={`res-body reveal ${inView ? "show" : ""}`} style={{ animationDelay: "0.16s" }}>
        Good decisions start with clear information. Explore our resources for students, clients, and practitioners.
      </p>

      <div className="res-grid">
        {resources.map((r, i) => (
          <Link
            key={i}
            to={r.to}
            className={`res-pill ${inView ? "show" : ""}`}
            style={{ animationDelay: `${0.26 + i * 0.06}s` }}
          >
            {r.label}
          </Link>
        ))}
      </div>

      <div
        className={`res-foot reveal ${inView ? "show" : ""}`}
        style={{ animationDelay: `${0.3 + resources.length * 0.06}s` }}
      >
        <Link to="/resources" className="res-foot-link">
          Explore all Resources <span>→</span>
        </Link>
      </div>
    </section>
  );
}