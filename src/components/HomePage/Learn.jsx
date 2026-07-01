import React from "react";
import { Link } from "react-router-dom";

const Check = () => (
  <span className="check-icon">
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
      <polyline points="1.5,6 4.5,9 10.5,3" stroke="#1c7c47" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  </span>
);

const WhoIcon = ({ index }) => {
  const paths = [
    <path d="M2 7l9-4 9 4-9 4-9-4Z" />,
    <path d="M12 19s-7-4.4-7-9.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 7 3.5C19 14.6 12 19 12 19Z" />,
    <path d="M4 8h16v10H4V8Zm4 0V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />,
    <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm2.5-12.5L13 13l-3.5 1.5L11 11l3.5-2.5Z" />,
  ];
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {paths[index % paths.length]}
    </svg>
  );
};

export default function LearnSection({ checklist, whoList, inView }) {
  const styles = `
    @keyframes fadeUp {
      0% { transform: translateY(22px); opacity: 0; }
      100% { transform: translateY(0); opacity: 1; }
    }

    @keyframes cardReveal {
      0% { transform: translateX(34px) rotate(1.5deg); opacity: 0; }
      60% { transform: translateX(-4px) rotate(-0.3deg); opacity: 1; }
      100% { transform: translateX(0) rotate(0deg); opacity: 1; }
    }

    @keyframes checkSlide {
      0% { transform: translateX(-14px); opacity: 0; }
      100% { transform: translateX(0); opacity: 1; }
    }

    @keyframes rowIn {
      0% { transform: translateY(14px); opacity: 0; }
      100% { transform: translateY(0); opacity: 1; }
    }

    @keyframes glowDrift {
      0%, 100% { transform: translate(0,0) scale(1); }
      50% { transform: translate(-3%, 4%) scale(1.08); }
    }

    .learn-section .reveal {
      opacity: 0;
    }
    .learn-section .reveal.show {
      animation: fadeUp 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    .learn-section .reveal-l {
      opacity: 0;
      margin-top: 0;
      align-self: start;
    }
    .learn-section .reveal-l.show {
      animation: cardReveal 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    .check-list li {
      opacity: 0;
    }
    .reveal.show .check-list li {
      animation: checkSlide 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    .check-icon {
      display: inline-flex;
      transition: transform 0.25s ease;
    }
    .check-list li:hover .check-icon {
      transform: scale(1.2);
    }

    .btn-primary {
      transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
    }
    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 22px -8px rgba(28,124,71,0.45);
    }

    .who-card {
      position: relative;
      background: linear-gradient(165deg, #1a2e1a 0%, #16271a 100%);
      border-radius: 24px;
      padding: 0 32px 32px;      /* top padding removed – aligns with left eyebrow */
      box-shadow: 0 24px 50px -22px rgba(20,38,22,0.55);
      overflow: hidden;
      transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s ease;
    }

    .who-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 30px 58px -22px rgba(20,38,22,0.6);
    }

    .who-card-glow {
      position: absolute;
      top: -30%;
      right: -25%;
      width: 14rem;
      height: 14rem;
      background: radial-gradient(circle, rgba(74,222,128,0.3) 0%, transparent 70%);
      pointer-events: none;
      animation: glowDrift 10s ease-in-out infinite;
    }

    .who-card-eyebrow {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      font-size: 11.5px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #4ade80;
      margin: 0 0 6px;          /* no top margin – starts at card edge */
    }

    .who-card-eyebrow::before {
      content: "";
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #4ade80;
      box-shadow: 0 0 0 4px rgba(74,222,128,0.18);
    }

    .who-card-title {
      position: relative;
      font-size: 22px;
      font-weight: 700;
      color: #ffffff;
      margin: 0 0 22px;
      line-height: 1.25;
    }

    .who-list {
      position: relative;
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .who-row {
      display: flex;
      align-items: flex-start;
      gap: 14px;
      padding: 14px 12px;
      border-radius: 14px;
      opacity: 0;
      transition: background 0.25s ease;
    }

    .who-card.show .who-row {
      animation: rowIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    .who-row:hover {
      background: rgba(255,255,255,0.05);
    }

    .who-row + .who-row {
      border-top: 1px solid rgba(255,255,255,0.07);
    }

    .who-icon-wrap {
      flex-shrink: 0;
      width: 36px;
      height: 36px;
      border-radius: 10px;
      background: rgba(74,222,128,0.12);
      color: #4ade80;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1), background 0.25s ease;
    }

    .who-row:hover .who-icon-wrap {
      transform: scale(1.1) rotate(-6deg);
      background: rgba(74,222,128,0.2);
    }

    .who-row-text strong {
      display: block;
      font-size: 14.5px;
      font-weight: 700;
      color: #ffffff;
      margin-bottom: 3px;
    }

    .who-row-text span {
      font-size: 13.5px;
      line-height: 1.55;
      color: rgba(255,255,255,0.55);
    }

    @media (prefers-reduced-motion: reduce) {
      .learn-section .reveal,
      .learn-section .reveal-l,
      .check-list li,
      .btn-primary,
      .who-card,
      .who-row,
      .who-icon-wrap,
      .who-card-glow,
      .check-icon {
        animation: none !important;
        transition: none !important;
        opacity: 1 !important;
      }
    }
  `;

  return (
    <section className="hn-section learn-section">
      <style>{styles}</style>
      <span className={`eyebrow eyebrow--green reveal ${inView ? "show" : ""}`}>Course Pathway</span>
      <h2 className={`learn-heading reveal ${inView ? "show" : ""}`} style={{ animationDelay: "0.08s" }}>
        Learn Hijama with <em>Guidance &amp; Confidence</em>
      </h2>
      <div className="learn-grid grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start"> {/* ← items-start */}
        <div className={`reveal ${inView ? "show" : ""}`} style={{ animationDelay: "0.15s" }}>
          <p className="learn-body">
            Our Hijama course gives students a clear learning path – from understanding the Sunnah to mastering clinical
            standards so you build confidence step by step with the right support.
          </p>
          <ul className="check-list">
            {checklist.map((item, i) => (
              <li key={i} style={{ animationDelay: `${0.2 + i * 0.06}s` }}>
                <Check />{item}
              </li>
            ))}
          </ul>
          <Link to="/courses/hijama" className="btn-primary">Explore the Hijama Course →</Link>
        </div>

        <div className={`reveal-l ${inView ? "show" : ""}`} style={{ animationDelay: "0.2s" }}>
          <div className={`who-card ${inView ? "show" : ""}`}>
            <div className="who-card-glow" />
            <span className="who-card-eyebrow">Eligibility</span>
            <h3 className="who-card-title">Who Can Join?</h3>
            <ul className="who-list">
              {whoList.map(([label, desc], i) => (
                <li
                  key={i}
                  className="who-row"
                  style={{ animationDelay: `${0.4 + i * 0.09}s` }}
                >
                  <span className="who-icon-wrap">
                    <WhoIcon index={i} />
                  </span>
                  <span className="who-row-text">
                    <strong>{label}</strong>
                    <span>{desc}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}