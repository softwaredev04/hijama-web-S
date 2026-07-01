import React from "react";
import { Link } from "react-router-dom";
import imgOne from "../../assets/onlineLearn.png";

export default function LearnOnline({ inView }) {
  return (
    <section className="hn-section lon-section">
      <style>{`
        .lon-section {
          position: relative;
          overflow: hidden;
          background: radial-gradient(circle at 85% 20%, rgba(34,197,94,0.08) 0%, transparent 55%),
                      linear-gradient(180deg, #0a0f1a 0%, #0c1422 100%);
          padding-left: 64px;
          padding-right: 64px;
          padding-top: 92px;
          padding-bottom: 92px;
        }

        @media (max-width: 860px) {
          .lon-section {
            padding-left: 24px;
            padding-right: 24px;
            padding-top: 56px;
            padding-bottom: 56px;
          }
        }

        .lon-glow {
          position: absolute;
          bottom: -16%;
          left: -8%;
          width: 26rem;
          height: 26rem;
          background: radial-gradient(circle, rgba(34,197,94,0.1) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }

        .lon-grid {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 60px;
          align-items: center;
        }

        @media (max-width: 920px) {
          .lon-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }

        .lon-text {
          opacity: 0;
          transform: translateY(20px);
        }

        .lon-text.show {
          animation: lonFadeUp 0.7s cubic-bezier(0.22,1,0.36,1) forwards;
        }

        @keyframes lonFadeUp {
          to { opacity: 1; transform: translateY(0); }
        }

        .lon-cta {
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
        }

        .lon-cta:hover {
          border-color: #22c55e;
          background: #16a34a;
          color: #ffffff;
          transform: translateY(-2px);
        }

        .lon-visual {
          position: relative;
          height: 420px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        @media (max-width: 920px) {
          .lon-visual {
            height: 360px;
            max-width: 420px;
            margin: 0 auto;
          }
        }

        @media (max-width: 480px) {
          .lon-visual { height: 300px; }
        }

        .lon-img-main {
          width: 100%;
          height: 100%;
          border-radius: 18px;
          overflow: hidden;
          border: 1px solid rgba(34,197,94,0.22);
          box-shadow: 0 24px 50px rgba(0,0,0,0.5);
          opacity: 0;
          transform: translateY(28px) scale(0.95);
        }

        .lon-img-main.show {
          animation: lonImgIn 0.85s cubic-bezier(0.22,1,0.36,1) forwards;
          animation-delay: 0.15s;
        }

        @keyframes lonImgIn {
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .lon-img-main img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
        }

        .lon-img-main:hover img {
          transform: scale(1.06);
        }

        @media (prefers-reduced-motion: reduce) {
          .lon-text, .lon-img-main {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="lon-glow" />

      <div className="lon-grid">
        <div className={`lon-text reveal ${inView ? "show" : ""}`}>
          <span className="eyebrow eyebrow--green">Online Learning</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white leading-tight mb-6">
            Can You Learn Hijama <span className="text-green-500">Online</span>?
          </h2>
          <p className="text-white/80 text-base md:text-lg leading-relaxed max-w-3xl">
            Yes, students can study the theory, foundations, safety, hygiene, client care, case studies,
            and professional practice online.
          </p>
          <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-3xl mt-4">
            However, Hijama is a practical skill, so practical understanding is very important. This
            course is designed to help students build theory first and then understand the practical
            side through guided learning, case studies, demonstrations, and assessment preparation.
          </p>
          <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-3xl mt-4">
            The goal is not just to complete lessons. The goal is to help students understand how
            Hijama should be approached safely and responsibly.
          </p>

          <Link to="/courses/practical" className="lon-cta">
            Learn About Practical Training →
          </Link>
        </div>

        <div className="lon-visual">
          <div className={`lon-img-main ${inView ? "show" : ""}`}>
            <img src={imgOne} alt="Online Hijama theory learning" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}