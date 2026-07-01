import React from "react";
import bgImg from "../../assets/intrested.png";

export default function InterestedSection({ questions, inView }) {
  return (
    <section className="hn-section ins-section">
      <style>{`
        .ins-section {
          position: relative;
          overflow: hidden;
          background: #060a12;
          padding-left: 64px;
          padding-right: 64px;
        }

        @media (max-width: 860px) {
          .ins-section {
            padding-left: 24px;
            padding-right: 24px;
          }
        }

        .ins-bg-img {
          position: absolute;
          inset: 0;
          background-image: url(${bgImg});
          background-size: cover;
          background-position: center;
          opacity: 0.28;
          transform: scale(1.05);
          z-index: 0;
        }

        .ins-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(6,10,18,0.92) 0%, rgba(6,10,18,0.75) 35%, rgba(6,10,18,0.95) 100%);
          z-index: 1;
        }

        .ins-glow-a {
          position: absolute;
          top: -12%;
          left: -6%;
          width: 28rem;
          height: 28rem;
          background: radial-gradient(circle, rgba(34,197,94,0.16) 0%, transparent 70%);
          z-index: 1;
          pointer-events: none;
        }

        .ins-glow-b {
          position: absolute;
          bottom: -15%;
          right: -8%;
          width: 24rem;
          height: 24rem;
          background: radial-gradient(circle, rgba(34,197,94,0.12) 0%, transparent 70%);
          z-index: 1;
          pointer-events: none;
        }

        .ins-content {
          position: relative;
          z-index: 2;
        }

        .ins-head {
          opacity: 0;
          transform: translateY(20px);
        }

        .ins-head.show {
          animation: insFadeUp 0.7s cubic-bezier(0.22,1,0.36,1) forwards;
        }

        @keyframes insFadeUp {
          to { opacity: 1; transform: translateY(0); }
        }

        .ins-sub {
          opacity: 0;
          transform: translateY(16px);
        }

        .ins-sub.show {
          animation: insFadeUp 0.6s cubic-bezier(0.22,1,0.36,1) forwards;
          animation-delay: 0.15s;
        }

        .ins-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 12px;
          margin-bottom: 32px;
        }

        @media (min-width: 768px) {
          .ins-grid { grid-template-columns: repeat(2, 1fr); }
        }

        .ins-q-card {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 16px 18px;
          background: rgba(255,255,255,0.04);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 12px;
          opacity: 0;
          transform: translateY(20px);
          transition: transform 0.35s cubic-bezier(0.22,1,0.36,1),
                      border-color 0.35s ease,
                      background 0.35s ease,
                      box-shadow 0.35s ease;
        }

        .ins-q-card.show {
          animation: insCardIn 0.6s cubic-bezier(0.22,1,0.36,1) forwards;
        }

        @keyframes insCardIn {
          to { opacity: 1; transform: translateY(0); }
        }

        .ins-q-card:hover {
          transform: translateY(-4px);
          border-color: rgba(34,197,94,0.45);
          background: rgba(34,197,94,0.07);
          box-shadow: 0 14px 30px rgba(0,0,0,0.4);
        }

        .ins-q-icon {
          flex-shrink: 0;
          width: 26px;
          height: 26px;
          border-radius: 999px;
          background: rgba(34,197,94,0.14);
          color: #4ade80;
          font-size: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.3s ease, background 0.3s ease;
        }

        .ins-q-card:hover .ins-q-icon {
          transform: scale(1.15) rotate(-6deg);
          background: rgba(34,197,94,0.25);
        }

        .ins-q-text {
          color: rgba(255,255,255,0.85);
          font-size: 14.5px;
          line-height: 1.5;
        }

        .ins-answer {
          position: relative;
          padding: 1px;
          border-radius: 20px;
          background: linear-gradient(135deg, rgba(34,197,94,0.5), rgba(34,197,94,0.05) 60%);
          opacity: 0;
          transform: translateY(24px);
        }

        .ins-answer.show {
          animation: insAnswerIn 0.7s cubic-bezier(0.22,1,0.36,1) forwards;
          animation-delay: 0.35s;
        }

        @keyframes insAnswerIn {
          to { opacity: 1; transform: translateY(0); }
        }

        .ins-answer-inner {
          background: rgba(10,16,26,0.85);
          backdrop-filter: blur(14px);
          border-radius: 19px;
          padding: 28px 32px;
        }

        @media (max-width: 640px) {
          .ins-answer-inner { padding: 22px 20px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .ins-head, .ins-sub, .ins-q-card, .ins-answer {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="ins-bg-img" />
      <div className="ins-overlay" />
      <div className="ins-glow-a" />
      <div className="ins-glow-b" />

      <div className={`ins-content reveal ${inView ? "show" : ""}`}>
        <div className={`ins-head ${inView ? "show" : ""}`}>
          <span className="eyebrow eyebrow--green">Common Questions</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white leading-tight mb-6">
            Are You Interested in Hijama But Not Sure <span className="text-green-500">Where to Start</span>?
          </h2>
          <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-3xl mb-8">
            Many students feel interested in Hijama, but they are unsure how to learn it properly.
          </p>
        </div>

        <p className={`ins-sub text-white/60 text-sm md:text-base leading-relaxed max-w-3xl mb-6 ${inView ? "show" : ""}`}>
          You may be asking:
        </p>

        <div className="ins-grid">
          {questions.map((q, idx) => (
            <div
              key={idx}
              className={`ins-q-card ${inView ? "show" : ""}`}
              style={{ animationDelay: `${0.2 + idx * 0.08}s` }}
            >
              <span className="ins-q-icon">❓</span>
              <span className="ins-q-text">{q}</span>
            </div>
          ))}
        </div>

        <div className={`ins-answer ${inView ? "show" : ""}`}>
          <div className="ins-answer-inner">
            <p className="text-white/80 text-base md:text-lg leading-relaxed">
              <span className="text-green-400 font-semibold">These are important questions.</span>{" "}
              Hijama should not be learned randomly. It requires correct knowledge, safety awareness,
              hygiene standards, client screening, contraindication awareness, aftercare guidance,
              consent, and responsible practice.
            </p>
            <p className="text-white/70 text-base md:text-lg leading-relaxed mt-4">
              That is why a structured Hijama certification course is important.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}