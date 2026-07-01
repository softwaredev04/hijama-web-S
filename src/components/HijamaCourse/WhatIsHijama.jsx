import React from "react";
import hijamaImg from "../../assets/whatishijama.jpg";

export default function WhatIsHijama({ inView }) {
  return (
    <section className="hn-section wih-section">
      <style>{`
        .wih-section {
          position: relative;
          overflow: hidden;
          background: radial-gradient(circle at 15% 25%, rgba(34,197,94,0.1) 0%, transparent 55%),
                      radial-gradient(circle at 90% 80%, rgba(34,197,94,0.07) 0%, transparent 50%),
                      linear-gradient(180deg, #0a0f1a 0%, #0c1422 100%);
          padding-left: 64px;
          padding-right: 64px;
          padding-top: 88px;
          padding-bottom: 88px;
        }

        @media (max-width: 860px) {
          .wih-section {
            padding-left: 24px;
            padding-right: 24px;
            padding-top: 56px;
            padding-bottom: 56px;
          }
        }

        .wih-pulse {
          position: absolute;
          top: 50%;
          left: 28%;
          width: 22rem;
          height: 22rem;
          margin-top: -11rem;
          margin-left: -11rem;
          border-radius: 999px;
          background: radial-gradient(circle, rgba(34,197,94,0.18) 0%, transparent 70%);
          z-index: 0;
          pointer-events: none;
          opacity: 0;
        }

        .wih-pulse.show {
          animation: wihPulse 1.8s ease-out forwards;
        }

        @keyframes wihPulse {
          0% { opacity: 0; transform: scale(0.4); }
          40% { opacity: 0.9; }
          100% { opacity: 0.5; transform: scale(1); }
        }

        .wih-grid {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 56px;
          align-items: center;
        }

        @media (max-width: 860px) {
          .wih-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
        }

        .wih-image-wrap {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid rgba(34,197,94,0.2);
          box-shadow: 0 20px 50px rgba(0,0,0,0.45);
          opacity: 0;
          transform: scale(0.7);
          filter: blur(14px);
          order: 1;
        }

        @media (max-width: 860px) {
          .wih-image-wrap { order: -1; }
        }

        .wih-image-wrap.show {
          animation: wihBlowout 0.95s cubic-bezier(0.16,1,0.3,1) forwards;
        }

        @keyframes wihBlowout {
          0% { opacity: 0; transform: scale(0.7); filter: blur(14px); }
          60% { opacity: 1; transform: scale(1.04); filter: blur(0px); }
          100% { opacity: 1; transform: scale(1); filter: blur(0px); }
        }

        .wih-image-wrap:hover img {
          transform: scale(1.04);
        }

        .wih-image-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
        }

        .wih-image-tag {
          position: absolute;
          bottom: 16px;
          left: 16px;
          background: rgba(10,15,26,0.75);
          backdrop-filter: blur(6px);
          border: 1px solid rgba(34,197,94,0.3);
          color: #86efac;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 8px 14px;
          border-radius: 999px;
        }

        .wih-text {
          order: 2;
          opacity: 0;
          transform: translateY(24px);
        }

        @media (max-width: 860px) {
          .wih-text { order: 1; }
        }

        .wih-text.show {
          animation: wihTextIn 0.7s cubic-bezier(0.22,1,0.36,1) forwards;
          animation-delay: 0.25s;
        }

        @keyframes wihTextIn {
          to { opacity: 1; transform: translateY(0); }
        }

        .wih-tag-row {
          opacity: 0;
        }

        .wih-tag-row.show {
          animation: wihTagFade 0.6s ease forwards;
          animation-delay: 0.6s;
        }

        @keyframes wihTagFade {
          to { opacity: 1; }
        }

        .wih-tag {
          transition: transform 0.3s ease, border-color 0.3s ease, background 0.3s ease;
        }

        .wih-tag:hover {
          transform: translateY(-3px);
          border-color: rgba(34,197,94,0.6);
          background: rgba(34,197,94,0.18);
        }

        @media (prefers-reduced-motion: reduce) {
          .wih-image-wrap, .wih-text, .wih-tag-row, .wih-pulse {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
            filter: none !important;
          }
        }
      `}</style>

      <div className={`wih-pulse ${inView ? "show" : ""}`} />

      <div className="wih-grid">
        <div className={`wih-image-wrap ${inView ? "show" : ""}`}>
          <img src={hijamaImg} alt="Hijama wet cupping practice" loading="lazy" />
          <span className="wih-image-tag">Traditional Hijama Practice</span>
        </div>

        <div className={`wih-text reveal ${inView ? "show" : ""}`}>
          <span className="eyebrow eyebrow--green">Understanding Hijama</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white leading-tight mb-6">
            What Is <span className="text-green-500">Hijama</span>?
          </h2>
          <p className="text-white/80 text-base md:text-lg leading-relaxed max-w-3xl">
            Hijama is commonly known as wet cupping. It is a traditional wellness practice connected
            with Islamic and natural health traditions.
          </p>
          <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-3xl mt-4">
            In this course, the main focus is Hijama / wet cupping. Students are also introduced to
            the basic differences between wet cupping, dry cupping, and other cupping methods so
            they can understand the wider field of cupping therapy.
          </p>
          <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-3xl mt-4">
            This helps students avoid confusion and understand where Hijama fits within cupping therapy.
          </p>
          <div className={`wih-tag-row mt-6 flex flex-wrap gap-3 ${inView ? "show" : ""}`}>
            <span className="wih-tag px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full text-green-300 text-sm font-medium">Focus: Wet Cupping</span>
            <span className="wih-tag px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full text-green-300 text-sm font-medium">Includes: Dry Cupping Overview</span>
            <span className="wih-tag px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full text-green-300 text-sm font-medium">Traditional &amp; Islamic Practice</span>
          </div>
        </div>
      </div>
    </section>
  );
}