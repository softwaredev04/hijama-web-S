import React from "react";
import { Link } from "react-router-dom";

export default function PathSection({ pathCards, inView }) {
  const styles = `
    @keyframes pathFadeUp {
      0% { transform: translateY(20px); opacity: 0; }
      100% { transform: translateY(0); opacity: 1; }
    }

    @keyframes cardIn {
      0% { transform: translateY(28px) scale(0.97); opacity: 0; }
      100% { transform: translateY(0) scale(1); opacity: 1; }
    }

    @keyframes numFloat {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-3px); }
    }

    .path-eyebrow-fade, .path-heading-fade {
      opacity: 0;
    }
    .path-eyebrow-fade.show, .path-heading-fade.show {
      animation: pathFadeUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    .path-section {
      position: relative;
      overflow: hidden;
    }

    .path-bg-glow {
      position: absolute;
      top: -10%;
      right: -8%;
      width: 26rem;
      height: 26rem;
      background: radial-gradient(circle, rgba(28,124,71,0.07) 0%, transparent 70%);
      pointer-events: none;
      z-index: 0;
    }

    .path-grid {
      position: relative;
      z-index: 1;
    }

    .path-card {
      opacity: 0;
      position: relative;
      background: #ffffff;
      border: 1px solid rgba(26,46,26,0.08);
      border-radius: 16px;
      padding: 28px 24px 24px;
      box-shadow: 0 1px 2px rgba(26,46,26,0.04);
      transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                  box-shadow 0.35s ease,
                  border-color 0.35s ease;
      overflow: hidden;
    }

    .path-card.show {
      animation: cardIn 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    .path-card:hover {
      transform: translateY(-6px);
      box-shadow: 0 18px 32px -12px rgba(26,46,26,0.18);
      border-color: rgba(28,124,71,0.25);
    }

    .path-card-topbar {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, #1c7c47, #2fa86a);
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .path-card:hover .path-card-topbar {
      transform: scaleX(1);
    }

    .path-card-num {
      position: absolute;
      top: 18px;
      right: 20px;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.04em;
      color: rgba(26,46,26,0.3);
      animation: numFloat 4s ease-in-out infinite;
    }

    .path-card-icon {
      width: 48px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 12px;
      background: rgba(28,124,71,0.08);
      color: #1c7c47;
      margin-bottom: 18px;
      transition: background 0.3s ease, transform 0.3s cubic-bezier(0.34,1.56,0.64,1);
    }

    .path-card:hover .path-card-icon {
      background: rgba(28,124,71,0.14);
      transform: scale(1.08) rotate(-4deg);
    }

    .path-card-title {
      font-size: 19px;
      font-weight: 700;
      color: #1a2e1a;
      margin: 0 0 8px;
      line-height: 1.3;
    }

    .path-card-body {
      font-size: 14.5px;
      line-height: 1.6;
      color: rgba(26,46,26,0.62);
      margin: 0 0 18px;
    }

    .path-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 14px;
      font-weight: 600;
      color: #1c7c47;
      text-decoration: none;
    }

    .path-link span {
      transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1);
      display: inline-block;
    }

    .path-card:hover .path-link span {
      transform: translateX(4px);
    }

    @media (prefers-reduced-motion: reduce) {
      .path-eyebrow-fade, .path-heading-fade, .path-card, .path-card-num, .path-card-topbar, .path-card-icon, .path-link span {
        animation: none !important;
        transition: none !important;
      }
      .path-card.show, .path-eyebrow-fade.show, .path-heading-fade.show {
        opacity: 1;
      }
    }
  `;

  return (
    <section className="hn-section path-section">
      <style>{styles}</style>
      <div className="path-bg-glow" />

      <span className={`eyebrow eyebrow--coral path-eyebrow-fade ${inView ? "show" : ""}`}>
        Where Do You Begin?
      </span>
      <h2
        className={`font-serif path-heading-fade ${inView ? "show" : ""}`}
        style={{
          fontSize: "clamp(32px,4vw,50px)",
          fontWeight: 700,
          color: "#1a2e1a",
          lineHeight: 1.1,
          marginBottom: 0,
          animationDelay: "0.08s",
        }}
      >
        Choose Your <em style={{ fontStyle: "italic", color: "#1c7c47" }}>Path</em>
      </h2>

      <div className="path-grid">
        {pathCards.map((card, i) => (
          <div
            key={i}
            className={`path-card ${inView ? "show" : ""}`}
            style={{ animationDelay: `${0.15 + i * 0.15}s` }}
          >
            <div className="path-card-topbar" />
            <span className="path-card-num">{card.num}</span>
            <div className="path-card-icon">{card.icon}</div>
            <h3 className="path-card-title">{card.title}</h3>
            <p className="path-card-body">{card.body}</p>
            <Link to={card.to} className="path-link">
              {card.cta} <span>→</span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}