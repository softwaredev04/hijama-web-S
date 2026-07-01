import React from "react";
import { Link } from "react-router-dom";

export default function Certification({ inView }) {
  return (
    <section className="hn-section cert-section">
      <style>{`
        .cert-section {
          position: relative;
          overflow: hidden;
          background: #07090f;
        }

        .cert-pattern {
          position: absolute;
          inset: 0;
          z-index: 0;
          opacity: 0.5;
          background-image:
            linear-gradient(rgba(34,197,94,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34,197,94,0.08) 1px, transparent 1px);
          background-size: 42px 42px;
          mask-image: radial-gradient(ellipse 75% 60% at 15% 20%, black 5%, transparent 75%);
          animation: certDrift 26s linear infinite;
        }

        @keyframes certDrift {
          0% { background-position: 0 0, 0 0; }
          100% { background-position: -42px 42px, 42px -42px; }
        }

        .cert-glow-a {
          position: absolute;
          top: -16%;
          right: -8%;
          width: 30rem;
          height: 30rem;
          background: radial-gradient(circle, rgba(34,197,94,0.18) 0%, transparent 70%);
          z-index: 0;
          pointer-events: none;
        }

        .cert-glow-b {
          position: absolute;
          bottom: -20%;
          left: -10%;
          width: 24rem;
          height: 24rem;
          background: radial-gradient(circle, rgba(34,197,94,0.1) 0%, transparent 70%);
          z-index: 0;
          pointer-events: none;
        }

        .cert-ring {
          position: absolute;
          top: 8%;
          right: 6%;
          width: 13rem;
          height: 13rem;
          border: 1.5px dashed rgba(74,222,128,0.22);
          border-radius: 999px;
          z-index: 0;
          opacity: 0;
        }

        .cert-ring.show {
          animation: certRingIn 1.2s ease forwards, certSpin 70s linear infinite;
          animation-delay: 0.3s, 0.3s;
        }

        @keyframes certRingIn {
          to { opacity: 1; }
        }

        @keyframes certSpin {
          to { transform: rotate(360deg); }
        }

        .cert-content {
          position: relative;
          z-index: 1;
        }

        .cert-head {
          opacity: 0;
          transform: translateY(20px);
        }

        .cert-head.show {
          animation: certFadeUp 0.7s cubic-bezier(0.22,1,0.36,1) forwards;
        }

        @keyframes certFadeUp {
          to { opacity: 1; transform: translateY(0); }
        }

        .cert-p {
          opacity: 0;
          transform: translateY(16px);
        }

        .cert-p.show {
          animation: certFadeUp 0.55s cubic-bezier(0.22,1,0.36,1) forwards;
        }

        .cert-note {
          position: relative;
          margin-top: 28px;
          padding: 1.5px;
          border-radius: 20px;
          background: linear-gradient(135deg, rgba(74,222,128,0.5), rgba(34,197,94,0.05) 60%);
          opacity: 0;
          transform: translateY(22px);
          max-width: 720px;
        }

        .cert-note.show {
          animation: certFadeUp 0.65s cubic-bezier(0.22,1,0.36,1) forwards;
          animation-delay: 0.35s;
        }

        .cert-note-inner {
          position: relative;
          display: flex;
          align-items: flex-start;
          gap: 14px;
          background: rgba(9,13,21,0.9);
          backdrop-filter: blur(14px);
          border-radius: 18.5px;
          padding: 22px 26px;
          overflow: hidden;
        }

        .cert-note-glow {
          position: absolute;
          top: -50%;
          right: -10%;
          width: 12rem;
          height: 12rem;
          background: radial-gradient(circle, rgba(34,197,94,0.16) 0%, transparent 70%);
          pointer-events: none;
        }

        .cert-note-icon {
          position: relative;
          flex-shrink: 0;
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: rgba(34,197,94,0.16);
          border: 1px solid rgba(74,222,128,0.35);
          color: #4ade80;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
        }

        .cert-cta {
          display: inline-block;
          margin-top: 32px;
          border: 1px solid rgba(34,197,94,0.4);
          color: #4ade80;
          padding: 13px 30px;
          border-radius: 999px;
          font-weight: 500;
          font-size: 14.5px;
          text-decoration: none;
          transition: all 0.3s ease;
          opacity: 0;
          transform: translateY(16px);
        }

        .cert-cta.show {
          animation: certFadeUp 0.6s cubic-bezier(0.22,1,0.36,1) forwards;
          animation-delay: 0.5s;
        }

        .cert-cta:hover {
          border-color: #22c55e;
          background: #16a34a;
          color: #ffffff;
          transform: translateY(-2px);
        }

        @media (prefers-reduced-motion: reduce) {
          .cert-head, .cert-p, .cert-note, .cert-cta, .cert-ring {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="cert-pattern" />
      <div className="cert-glow-a" />
      <div className="cert-glow-b" />
      <div className={`cert-ring ${inView ? "show" : ""}`} />

      <div className="cert-content">
        <div className={`cert-head ${inView ? "show" : ""}`}>
          <span className="eyebrow eyebrow--green">Certification</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white leading-tight mb-6">
            Certification After <span className="text-green-500">Course Completion</span>
          </h2>
        </div>

        <p className={`cert-p text-white/80 text-base md:text-lg leading-relaxed max-w-3xl ${inView ? "show" : ""}`} style={{ animationDelay: "0.12s" }}>
          After completing the required course modules, learning activities, case studies, and
          assessment steps, students can receive certification after successful completion.
        </p>
        <p className={`cert-p text-white/70 text-base md:text-lg leading-relaxed max-w-3xl mt-4 ${inView ? "show" : ""}`} style={{ animationDelay: "0.2s" }}>
          Certification helps show that you have completed structured Hijama training and
          understand the course standards.
        </p>

        <div className={`cert-note ${inView ? "show" : ""}`}>
          <div className="cert-note-inner">
            <div className="cert-note-glow" />
            <span className="cert-note-icon">!</span>
            <p className="relative text-white/70 text-sm md:text-base leading-relaxed">
              <span className="text-green-400 font-medium">Important:</span> Before offering Hijama
              professionally, students should always check local practice rules, insurance
              requirements, and professional requirements in their own area.
            </p>
          </div>
        </div>

        <Link to="/courses/certification" className={`cert-cta ${inView ? "show" : ""}`}>
          View Certification Details →
        </Link>
      </div>
    </section>
  );
}