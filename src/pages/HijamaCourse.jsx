// src/pages/HijamaCourse.jsx
import React, { useState, useEffect, useRef } from "react";

// ─── Import all section components ──────────────────────────────
import Hero from "../components/HijamaCourse/Hero";
import WhatIsCourse from "../components/HijamaCourse/WhatIsCourse";
import CourseAtGlance from "../components/HijamaCourse/CourseAtGlance";
import InterestedSection from "../components/HijamaCourse/InterestedSection";
import StructuredCourse from "../components/HijamaCourse/StructuredCourse";
import WhatIsHijama from "../components/HijamaCourse/WhatIsHijama";
import WhyLearnHijama from "../components/HijamaCourse/WhyLearnHijama";
import WhoCanJoin from "../components/HijamaCourse/WhoCanJoin";
import WhatYouWillLearn from "../components/HijamaCourse/WhatYouWillLearn";
import LearnOnline from "../components/HijamaCourse/LearnOnline";
import PracticalTraining from "../components/HijamaCourse/PracticalTraining";
import Certification from "../components/HijamaCourse/Certification";
import LearnFromHome from "../components/HijamaCourse/LearnFromHome";
import StudentSupport from "../components/HijamaCourse/StudentSupport";
import MeaningfulSkill from "../components/HijamaCourse/MeaningfulSkill";
import BecomePractitioner from "../components/HijamaCourse/BecomePractitioner";
import CourseFees from "../components/HijamaCourse/CourseFees";
import WhatIsIncluded from "../components/HijamaCourse/WhatIsIncluded";
import WhyChoose from "../components/HijamaCourse/WhyChoose";
import StudentTestimonials from "../components/HijamaCourse/Testimonials";
import FAQ from "../components/HijamaCourse/FAQ";
import FinalCTA from "../components/HijamaCourse/CTA";

// ─── Import all data ─────────────────────────────────────────────
import {
  stats,
  features,
  questions,
  benefits,
  audiences,
  curriculum,
  inclusions,
  reasons,
  testimonials,
  faqs,
} from "../components/HijamaCourse/HijamaData";

// ─── useInView hook (same as Home) ─────────────────────────────
function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

export default function HijamaCourse() {
  // Each section gets its own inView
  const [heroRef] = useInView(0.05);
  const [whatRef, whatInView] = useInView(0.1);
  const [glanceRef, glanceInView] = useInView(0.1);
  const [interestedRef, interestedInView] = useInView(0.1);
  const [structuredRef, structuredInView] = useInView(0.1);
  const [whatHijamaRef, whatHijamaInView] = useInView(0.1);
  const [whyLearnRef, whyLearnInView] = useInView(0.1);
  const [whoRef, whoInView] = useInView(0.1);
  const [learnRef, learnInView] = useInView(0.1);
  const [onlineRef, onlineInView] = useInView(0.1);
  const [practicalRef, practicalInView] = useInView(0.1);
  const [certRef, certInView] = useInView(0.1);
  const [homeRef, homeInView] = useInView(0.1);
  const [supportRef, supportInView] = useInView(0.1);
  const [meaningRef, meaningInView] = useInView(0.1);
  const [becomeRef, becomeInView] = useInView(0.1);
  const [feesRef, feesInView] = useInView(0.1);
  const [includedRef, includedInView] = useInView(0.1);
  const [whyChooseRef, whyChooseInView] = useInView(0.1);
  const [testRef, testInView] = useInView(0.1);
  const [faqRef, faqInView] = useInView(0.1);
  const [ctaRef, ctaInView] = useInView(0.1);

  useEffect(() => window.scrollTo(0, 0), []);

  return (
    <>
      {/* ─── Global styles – copy exactly from your Home.jsx ──────────── */}
      
       <style>{`
        /* ══════════════════════════════════
           GLOBAL RESETS & KEYFRAMES
        ══════════════════════════════════ */
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,500&family=Inter:wght@400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(36px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes slideLeft {
          from { opacity: 0; transform: translateX(32px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes drawLine {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }
        @keyframes shimmer {
          0%   { background-position: -300% center; }
          100% { background-position: 300% center; }
        }
        @keyframes orbDrift {
          0%,100% { transform: translate(0,0) scale(1); }
          40%      { transform: translate(20px,-16px) scale(1.05); }
          75%      { transform: translate(-14px,12px) scale(0.96); }
        }
        @keyframes popIn {
          0%   { opacity:0; transform:scale(0.7) rotate(-6deg); }
          65%  { transform:scale(1.06) rotate(1deg); }
          100% { opacity:1; transform:scale(1) rotate(0); }
        }
        @keyframes pulseRing {
          0%   { box-shadow: 0 0 0 0 rgba(28,124,71,0.4); }
          70%  { box-shadow: 0 0 0 12px rgba(28,124,71,0); }
          100% { box-shadow: 0 0 0 0 rgba(28,124,71,0); }
        }
        @keyframes floatY {
          0%,100% { transform: translateY(0); }
          50%      { transform: translateY(-8px); }
        }

        /* ══════════════════════════════════
           TYPOGRAPHY HELPERS
        ══════════════════════════════════ */
        .font-serif  { font-family: 'Playfair Display', Georgia, serif; }
        .font-body   { font-family: 'Inter', sans-serif; }

        .eyebrow {
          font-family: 'Inter', sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          display: block;
          margin-bottom: 14px;
        }
        .eyebrow--green  { color: #52b788; }
        .eyebrow--coral  { color: #e05c2a; }
        .eyebrow--muted  { color: #a8bfb0; }

        /* ══════════════════════════════════
           SHARED SECTION SHELL
        ══════════════════════════════════ */
        .hn-section {
          font-family: 'Inter', sans-serif;
          padding: 88px 80px;
          width: 100%;
          position: relative;
          overflow: hidden;
        }
        @media(max-width:1024px){ .hn-section{ padding:64px 48px; } }
        @media(max-width:768px) { .hn-section{ padding:48px 24px; } }

        /* ══════════════════════════════════
           SCROLL-REVEAL UTILITIES
        ══════════════════════════════════ */
        .reveal        { opacity:0; transform:translateY(28px); }
        .reveal.show   { animation: fadeUp 0.65s ease forwards; }
        .reveal-l      { opacity:0; transform:translateX(28px); }
        .reveal-l.show { animation: slideLeft 0.65s ease forwards; }
        .reveal-f      { opacity:0; }
        .reveal-f.show { animation: fadeIn 0.6s ease forwards; }

        /* ══════════════════════════════════
           CTA BUTTONS
        ══════════════════════════════════ */
        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #1c7c47;
          color: #fff;
          font-family: 'Inter', sans-serif;
          font-size: 14.5px;
          font-weight: 600;
          padding: 13px 28px;
          border-radius: 50px;
          text-decoration: none;
          transition: background 0.2s, box-shadow 0.2s, transform 0.15s;
          border: none;
          cursor: pointer;
        }
        .btn-primary:hover {
          background: #165f38;
          box-shadow: 0 8px 28px rgba(28,124,71,0.32);
          transform: translateY(-1px);
        }
        .btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border: 1.5px solid #1c7c47;
          color: #1c7c47;
          background: transparent;
          font-family: 'Inter', sans-serif;
          font-size: 14.5px;
          font-weight: 600;
          padding: 13px 28px;
          border-radius: 50px;
          text-decoration: none;
          transition: background 0.2s, transform 0.15s;
          cursor: pointer;
        }
        .btn-outline:hover {
          background: rgba(28,124,71,0.08);
          transform: translateY(-1px);
        }
        .btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border: 1.5px solid rgba(255,255,255,0.2);
          color: #fff;
          background: rgba(255,255,255,0.06);
          font-family: 'Inter', sans-serif;
          font-size: 14.5px;
          font-weight: 600;
          padding: 13px 28px;
          border-radius: 50px;
          text-decoration: none;
          transition: background 0.2s, transform 0.15s;
          cursor: pointer;
          backdrop-filter: blur(6px);
        }
        .btn-ghost:hover {
          background: rgba(255,255,255,0.14);
          transform: translateY(-1px);
        }
        .btn-white-outline {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border: 1.5px solid rgba(255,255,255,0.35);
          color: #fff;
          background: transparent;
          font-family: 'Inter', sans-serif;
          font-size: 14.5px;
          font-weight: 600;
          padding: 13px 28px;
          border-radius: 50px;
          text-decoration: none;
          transition: background 0.2s, border-color 0.2s, transform 0.15s;
          cursor: pointer;
        }
        .btn-white-outline:hover {
          background: rgba(255,255,255,0.1);
          border-color: rgba(255,255,255,0.7);
          transform: translateY(-1px);
        }

        /* ══════════════════════════════════
           1. HERO
        ══════════════════════════════════ */
        .hero {
          background: #1a2e1a;
          min-height: 92vh;
          display: flex;
          align-items: center;
        }
        .hero-inner {
          max-width: 760px;
          position: relative;
          z-index: 1;
        }
        .hero-orb {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          z-index: 0;
        }
        .hero-orb-1 {
          width: 480px; height: 480px;
          background: radial-gradient(circle, rgba(28,124,71,0.22) 0%, transparent 70%);
          top: -80px; right: -60px;
          animation: orbDrift 12s ease-in-out infinite;
        }
        .hero-orb-2 {
          width: 260px; height: 260px;
          background: radial-gradient(circle, rgba(224,92,42,0.12) 0%, transparent 70%);
          bottom: 10%; left: 55%;
          animation: orbDrift 16s ease-in-out infinite reverse;
        }
        .hero-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(28,124,71,0.18);
          border: 1px solid rgba(82,183,136,0.3);
          border-radius: 50px;
          padding: 6px 14px;
          font-size: 12px;
          font-weight: 600;
          color: #52b788;
          letter-spacing: 0.08em;
          margin-bottom: 24px;
          animation: fadeUp 0.5s ease forwards;
        }
        .hero-tag-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #52b788;
          animation: pulseRing 2s ease-in-out infinite;
        }
        .hero-h1 {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(40px, 5.5vw, 72px);
          font-weight: 700;
          color: #fff;
          line-height: 1.08;
          margin-bottom: 20px;
          opacity: 0;
          animation: fadeUp 0.7s ease 0.1s forwards;
        }
        .hero-h1 em {
          font-style: italic;
          background: linear-gradient(90deg, #52b788 0%, #1c7c47 40%, #52b788 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s linear infinite;
        }
        .hero-sub {
          font-size: clamp(18px, 2.2vw, 24px);
          color: rgba(255,255,255,0.7);
          font-weight: 400;
          margin-bottom: 20px;
          opacity: 0;
          animation: fadeUp 0.7s ease 0.22s forwards;
        }
        .hero-body {
          font-size: 15.5px;
          color: rgba(255,255,255,0.55);
          line-height: 1.8;
          max-width: 620px;
          margin-bottom: 36px;
          opacity: 0;
          animation: fadeUp 0.7s ease 0.34s forwards;
        }
        .hero-btns {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          opacity: 0;
          animation: fadeUp 0.7s ease 0.46s forwards;
        }
        .hero-divider {
          width: 100%;
          height: 1px;
          background: rgba(255,255,255,0.08);
          margin: 56px 0 0;
          transform-origin: left;
          animation: drawLine 1.1s cubic-bezier(0.4,0,0.2,1) 0.6s forwards;
          transform: scaleX(0);
          opacity: 0;
          animation: fadeIn 0.01s 0.6s forwards, drawLine 1.1s cubic-bezier(0.4,0,0.2,1) 0.6s forwards;
        }
        .hero-stats {
          display: flex;
          gap: 40px;
          flex-wrap: wrap;
          padding-top: 28px;
          opacity: 0;
          animation: fadeUp 0.6s ease 0.7s forwards;
        }
        .hero-stat-num {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 30px;
          font-weight: 700;
          color: #52b788;
          line-height: 1;
        }
        .hero-stat-label {
          font-size: 12px;
          color: rgba(255,255,255,0.4);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-top: 4px;
        }
        .hero-stat-sep {
          width: 1px;
          background: rgba(255,255,255,0.1);
          align-self: stretch;
        }

        /* ══════════════════════════════════
           2. CHOOSE YOUR PATH
        ══════════════════════════════════ */
        .path-section { background: #ffffff; }
        .path-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 28px;
          margin-top: 48px;
        }
        @media(max-width:768px){ .path-grid{ grid-template-columns:1fr; } }

        .path-card {
          border: 1px solid #ddeae2;
          border-radius: 20px;
          padding: 40px 36px;
          position: relative;
          overflow: hidden;
          cursor: default;
          transition: border-color 0.25s, box-shadow 0.25s, transform 0.2s;
          opacity: 0;
          transform: translateY(28px);
        }
        .path-card.show { animation: fadeUp 0.65s ease forwards; }
        .path-card:hover {
          border-color: #1c7c47;
          box-shadow: 0 16px 48px rgba(28,124,71,0.1);
          transform: translateY(-3px);
        }
        .path-card-topbar {
          position: absolute;
          top: 0; left: 0;
          height: 3px;
          background: #1c7c47;
          width: 0;
          transition: width 0.4s cubic-bezier(0.4,0,0.2,1);
          border-radius: 20px 0 0 0;
        }
        .path-card:hover .path-card-topbar { width: 100%; }
        .path-card-num {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 11px;
          font-weight: 700;
          color: #b8d4c0;
          letter-spacing: 0.1em;
          margin-bottom: 16px;
          display: block;
        }
        .path-card-icon {
          width: 56px; height: 56px;
          border-radius: 14px;
          background: #e8f5ef;
          border: 1.5px solid #a8d5b8;
          display: flex; align-items: center; justify-content: center;
          font-size: 24px;
          margin-bottom: 20px;
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .path-card:hover .path-card-icon {
          transform: translateY(-4px) scale(1.06);
          box-shadow: 0 8px 20px rgba(28,124,71,0.15);
        }
        .path-card-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 26px;
          font-weight: 700;
          color: #1a2e1a;
          margin-bottom: 12px;
          line-height: 1.2;
        }
        .path-card-body {
          font-size: 14.5px;
          color: #4a5568;
          line-height: 1.75;
          margin-bottom: 24px;
        }
        .path-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 14px;
          font-weight: 600;
          color: #1c7c47;
          text-decoration: none;
          transition: gap 0.2s;
        }
        .path-link:hover { gap: 10px; }

        /* ══════════════════════════════════
           3. TRUST STRIP
        ══════════════════════════════════ */
        .trust-section { background: #f4f9f6; }
        .trust-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }
        @media(max-width:900px){ .trust-grid{ grid-template-columns:1fr; gap:36px; } }

        .trust-heading {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(30px, 3.5vw, 44px);
          font-weight: 700;
          color: #1a2e1a;
          line-height: 1.15;
          margin-bottom: 16px;
        }
        .trust-heading em { font-style: italic; color: #1c7c47; }
        .trust-body {
          font-size: 15px;
          color: #4a5568;
          line-height: 1.8;
          margin-bottom: 24px;
        }
        .trust-note {
          font-size: 13px;
          color: #718096;
          line-height: 1.65;
        }
        .badge-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .badge-pill {
          background: #fff;
          border: 1.5px solid #c8dfd0;
          border-radius: 50px;
          padding: 8px 18px;
          font-size: 13px;
          font-weight: 600;
          color: #1a2e1a;
          transition: border-color 0.2s, transform 0.2s, box-shadow 0.2s;
          cursor: default;
        }
        .badge-pill:hover {
          border-color: #1c7c47;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(28,124,71,0.12);
        }

        /* ══════════════════════════════════
           4. LEARN HIJAMA
        ══════════════════════════════════ */
        .learn-section { background: #1a2e1a; }
        .learn-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          margin-top: 48px;
          align-items: start;
        }
        @media(max-width:900px){ .learn-grid{ grid-template-columns:1fr; gap:36px; } }

        .learn-heading {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(28px, 3vw, 42px);
          font-weight: 700;
          color: #fff;
          line-height: 1.15;
          margin-bottom: 16px;
        }
        .learn-heading em { font-style: italic; color: #52b788; }
        .learn-body {
          font-size: 15px;
          color: rgba(255,255,255,0.65);
          line-height: 1.8;
          margin-bottom: 28px;
        }
        .check-list { list-style: none; padding: 0; margin-bottom: 32px; }
        .check-list li {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          font-size: 14.5px;
          color: rgba(255,255,255,0.8);
          padding: 5px 0;
        }
        .check-icon {
          width: 22px; height: 22px;
          border-radius: 50%;
          background: #1c7c47;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
          margin-top: 1px;
        }
        .who-card {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 20px;
          padding: 32px;
        }
        .who-card-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 20px;
          font-weight: 700;
          color: #52b788;
          margin-bottom: 16px;
        }
        .who-list { list-style: none; padding: 0; }
        .who-list li {
          font-size: 13.5px;
          color: rgba(255,255,255,0.65);
          padding: 5px 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .who-list li:last-child { border-bottom: none; }
        .who-list strong { color: #52b788; font-weight: 600; }

        /* ══════════════════════════════════
           5. BOOK TREATMENT
        ══════════════════════════════════ */
        .book-section { background: #ffffff; }
        .book-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          margin-top: 48px;
          align-items: start;
        }
        @media(max-width:900px){ .book-grid{ grid-template-columns:1fr; gap:36px; } }

        .book-heading {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(28px, 3vw, 42px);
          font-weight: 700;
          color: #1a2e1a;
          line-height: 1.15;
          margin-bottom: 16px;
        }
        .book-heading em { font-style: italic; color: #1c7c47; }
        .book-body {
          font-size: 15px;
          color: #4a5568;
          line-height: 1.8;
          margin-bottom: 12px;
        }
        .book-note {
          font-size: 13px;
          color: #718096;
          margin-bottom: 28px;
          line-height: 1.65;
        }
        .book-card {
          background: #f4f9f6;
          border: 1px solid #c8dfd0;
          border-radius: 20px;
          padding: 32px;
        }
        .book-card-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 19px;
          font-weight: 700;
          color: #1a2e1a;
          margin-bottom: 16px;
        }
        .dot-list { list-style: none; padding: 0; }
        .dot-list li {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          color: #4a5568;
          padding: 6px 0;
          border-bottom: 1px solid #e8f0ea;
        }
        .dot-list li:last-child { border-bottom: none; }
        .dot-list li::before {
          content: '';
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #1c7c47;
          flex-shrink: 0;
        }
        .book-disclaimer {
          font-size: 12px;
          color: #a0aec0;
          margin-top: 16px;
          line-height: 1.6;
        }

        /* ══════════════════════════════════
           6. WHY CHOOSE US
        ══════════════════════════════════ */
        .why-section { background: #f4f9f6; }
        .why-heading {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(30px, 3.5vw, 46px);
          font-weight: 700;
          color: #1a2e1a;
          line-height: 1.15;
          margin-bottom: 16px;
        }
        .why-heading em { font-style: italic; color: #1c7c47; }
        .why-body {
          font-size: 15px;
          color: #4a5568;
          line-height: 1.8;
          max-width: 600px;
          margin-bottom: 48px;
        }
        .why-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        @media(max-width:900px){ .why-grid{ grid-template-columns:repeat(2,1fr); } }
        @media(max-width:480px){ .why-grid{ grid-template-columns:1fr; } }

        .why-card {
          background: #fff;
          border: 1px solid #ddeae2;
          border-radius: 16px;
          padding: 28px 20px;
          text-align: center;
          transition: border-color 0.25s, box-shadow 0.25s, transform 0.2s;
          cursor: default;
          opacity: 0;
          transform: translateY(24px);
        }
        .why-card.show { animation: fadeUp 0.55s ease forwards; }
        .why-card:hover {
          border-color: #1c7c47;
          box-shadow: 0 8px 28px rgba(28,124,71,0.1);
          transform: translateY(-4px);
        }
        .why-card-icon {
          font-size: 28px;
          display: block;
          margin-bottom: 12px;
          transition: transform 0.3s;
        }
        .why-card:hover .why-card-icon { transform: scale(1.15) rotate(-4deg); }
        .why-card-label {
          font-size: 13.5px;
          color: #2d3748;
          font-weight: 500;
          line-height: 1.4;
        }

        /* ══════════════════════════════════
           7. PRACTITIONERS
        ══════════════════════════════════ */
        .pract-section { background: #1a2e1a; }
        .pract-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 40px;
          flex-wrap: wrap;
        }
        .pract-heading {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(28px, 3.5vw, 44px);
          font-weight: 700;
          color: #fff;
          line-height: 1.15;
          margin-bottom: 14px;
        }
        .pract-heading em { font-style: italic; color: #52b788; }
        .pract-body {
          font-size: 15px;
          color: rgba(255,255,255,0.6);
          line-height: 1.8;
          max-width: 560px;
        }
        .pract-visual {
          display: flex;
          gap: -12px;
          flex-shrink: 0;
        }
        .pract-avatar {
          width: 52px; height: 52px;
          border-radius: 50%;
          border: 2.5px solid #1a2e1a;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 16px;
          font-weight: 700;
          color: #fff;
          display: flex; align-items: center; justify-content: center;
          margin-left: -10px;
          transition: transform 0.2s;
          animation: floatY 3.5s ease-in-out infinite;
        }
        .pract-avatar:first-child { margin-left: 0; }
        .pract-avatar:hover { transform: translateY(-6px) scale(1.1); z-index:10; }

        /* ══════════════════════════════════
           8. TESTIMONIALS
        ══════════════════════════════════ */
        .test-section { background: #ffffff; }
        .test-heading {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(28px, 3.5vw, 44px);
          font-weight: 700;
          color: #1a2e1a;
          line-height: 1.15;
          margin-bottom: 12px;
        }
        .test-heading em { font-style: italic; color: #1c7c47; }
        .test-sub {
          font-size: 15px;
          color: #718096;
          margin-bottom: 48px;
        }
        .test-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        @media(max-width:900px){ .test-grid{ grid-template-columns:1fr; } }

        .test-card {
          background: #f4f9f6;
          border: 1px solid #c8dfd0;
          border-radius: 20px;
          padding: 32px 28px;
          position: relative;
          transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s;
          opacity: 0;
          transform: translateY(28px);
        }
        .test-card.show { animation: fadeUp 0.6s ease forwards; }
        .test-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 36px rgba(28,124,71,0.12);
          border-color: #1c7c47;
        }
        .test-quote-mark {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 56px;
          line-height: 0.7;
          color: #b8ddc8;
          display: block;
          margin-bottom: 12px;
          user-select: none;
        }
        .test-text {
          font-family: 'Playfair Display', Georgia, serif;
          font-style: italic;
          font-size: 15.5px;
          color: #2d3748;
          line-height: 1.7;
          margin-bottom: 24px;
        }
        .test-divider {
          width: 32px; height: 2px;
          background: #1c7c47;
          margin-bottom: 16px;
          border-radius: 1px;
        }
        .test-name {
          font-size: 15px;
          font-weight: 700;
          color: #1a2e1a;
        }
        .test-role {
          font-size: 12.5px;
          color: #718096;
          margin-top: 3px;
        }

        /* ══════════════════════════════════
           9. RESOURCES
        ══════════════════════════════════ */
        .res-section { background: #f4f9f6; }
        .res-heading {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(28px, 3.5vw, 44px);
          font-weight: 700;
          color: #1a2e1a;
          margin-bottom: 12px;
        }
        .res-heading em { font-style: italic; color: #1c7c47; }
        .res-body {
          font-size: 15px;
          color: #4a5568;
          max-width: 540px;
          margin-bottom: 40px;
          line-height: 1.8;
        }
        .res-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
        }
        @media(max-width:900px){ .res-grid{ grid-template-columns:repeat(2,1fr); } }
        @media(max-width:480px){ .res-grid{ grid-template-columns:1fr; } }

        .res-pill {
          background: #fff;
          border: 1px solid #ddeae2;
          border-radius: 12px;
          padding: 14px 16px;
          font-size: 13.5px;
          font-weight: 500;
          color: #2d3748;
          text-decoration: none;
          transition: background 0.2s, border-color 0.2s, color 0.2s, transform 0.15s;
          display: block;
        }
        .res-pill:hover {
          background: #1c7c47;
          border-color: #1c7c47;
          color: #fff;
          transform: translateY(-2px);
        }

        /* ══════════════════════════════════
           10. FAQ
        ══════════════════════════════════ */
        .faq-section { background: #ffffff; }
        .faq-heading {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(28px, 3.5vw, 44px);
          font-weight: 700;
          color: #1a2e1a;
          margin-bottom: 12px;
        }
        .faq-heading em { font-style: italic; color: #1c7c47; }
        .faq-sub { font-size: 15px; color: #718096; margin-bottom: 44px; }
        .faq-list { max-width: 740px; }
        .faq-item {
          border-bottom: 1px solid #e8ede9;
          opacity: 0;
        }
        .faq-item.show { animation: fadeUp 0.5s ease forwards; }
        .faq-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 20px 0;
          background: none;
          border: none;
          cursor: pointer;
          font-family: 'Inter', sans-serif;
          font-size: 15px;
          font-weight: 500;
          color: #1a2e1a;
          text-align: left;
          gap: 16px;
          transition: color 0.2s;
        }
        .faq-btn:hover, .faq-btn--open { color: #1c7c47; }
        .faq-chevron {
          flex-shrink: 0;
          color: #a0b8a8;
          transition: transform 0.3s ease, color 0.2s;
        }
        .faq-chevron--open {
          transform: rotate(180deg);
          color: #1c7c47;
        }
        .faq-body {
          overflow: hidden;
          max-height: 0;
          transition: max-height 0.35s cubic-bezier(0.4,0,0.2,1);
        }
        .faq-body--open { max-height: 300px; }
        .faq-body p {
          font-size: 14.5px;
          color: #4a5568;
          line-height: 1.78;
          padding-bottom: 20px;
        }

        /* ══════════════════════════════════
           11. FINAL CTA
        ══════════════════════════════════ */
        .cta-section {
          background: #1a2e1a;
          text-align: center;
        }
        .cta-orb {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }
        .cta-orb-1 {
          width: 420px; height: 420px;
          background: radial-gradient(circle, rgba(28,124,71,0.2) 0%, transparent 70%);
          top: -100px; left: -100px;
          animation: orbDrift 14s ease-in-out infinite;
        }
        .cta-orb-2 {
          width: 280px; height: 280px;
          background: radial-gradient(circle, rgba(224,92,42,0.1) 0%, transparent 70%);
          bottom: -60px; right: -60px;
          animation: orbDrift 18s ease-in-out infinite reverse;
        }
        .cta-label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(82,183,136,0.12);
          border: 1px solid rgba(82,183,136,0.25);
          border-radius: 50px;
          padding: 6px 14px;
          font-size: 12px;
          font-weight: 600;
          color: #52b788;
          letter-spacing: 0.08em;
          margin-bottom: 24px;
        }
        .cta-heading {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(32px, 4.5vw, 58px);
          font-weight: 700;
          color: #fff;
          line-height: 1.1;
          margin-bottom: 20px;
          max-width: 680px;
          margin-left: auto;
          margin-right: auto;
        }
        .cta-heading em {
          font-style: italic;
          background: linear-gradient(90deg, #52b788 0%, #1c7c47 40%, #52b788 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s linear infinite;
        }
        .cta-body {
          font-size: 16px;
          color: rgba(255,255,255,0.6);
          max-width: 520px;
          margin: 0 auto 40px;
          line-height: 1.8;
        }
        .cta-btns {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          justify-content: center;
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation: none !important;
            transition: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>


      {/* ─── Render sections ────────────────────────────────────── */}
      <div ref={heroRef}>
        <Hero stats={stats} />
      </div>

      <div ref={whatRef}>
        <WhatIsCourse inView={whatInView} />
      </div>

      <div ref={glanceRef}>
        <CourseAtGlance features={features} inView={glanceInView} />
      </div>

      <div ref={interestedRef}>
        <InterestedSection questions={questions} inView={interestedInView} />
      </div>

      <div ref={structuredRef}>
        <StructuredCourse inView={structuredInView} />
      </div>

      <div ref={whatHijamaRef}>
        <WhatIsHijama inView={whatHijamaInView} />
      </div>

      <div ref={whyLearnRef}>
        <WhyLearnHijama benefits={benefits} inView={whyLearnInView} />
      </div>

      <div ref={whoRef}>
        <WhoCanJoin audiences={audiences} inView={whoInView} />
      </div>

      <div ref={learnRef}>
        <WhatYouWillLearn curriculum={curriculum} inView={learnInView} />
      </div>

      <div ref={onlineRef}>
        <LearnOnline inView={onlineInView} />
      </div>

      <div ref={practicalRef}>
        <PracticalTraining inView={practicalInView} />
      </div>

      <div ref={certRef}>
        <Certification inView={certInView} />
      </div>

      <div ref={homeRef}>
        <LearnFromHome inView={homeInView} />
      </div>

      <div ref={supportRef}>
        <StudentSupport inView={supportInView} />
      </div>

      <div ref={meaningRef}>
        <MeaningfulSkill inView={meaningInView} />
      </div>

      <div ref={becomeRef}>
        <BecomePractitioner inView={becomeInView} />
      </div>

      <div ref={feesRef}>
        <CourseFees inView={feesInView} />
      </div>

      <div ref={includedRef}>
        <WhatIsIncluded inclusions={inclusions} inView={includedInView} />
      </div>

      <div ref={whyChooseRef}>
        <WhyChoose reasons={reasons} inView={whyChooseInView} />
      </div>

      <div ref={testRef}>
        <StudentTestimonials testimonials={testimonials} inView={testInView} />
      </div>

      <div ref={faqRef}>
        <FAQ faqs={faqs} inView={faqInView} />
      </div>

      <div ref={ctaRef}>
        <FinalCTA inView={ctaInView} />
      </div>
    </>
  );
}