import React from "react";
import bgImage from "../../assets/cuppingTherapy.png";

export default function HeroSection({ stats }) {
  // Transform stats: replace "1,000+" with "4,000+"
  const updatedStats = stats.map((stat) => {
    if (stat.number === "1,000+") {
      return { ...stat, number: "4,000+" };
    }
    return stat;
  });

  return (
    <>
      <style>{`
        .hero {
          position: relative;
          background-image: url(${bgImage});
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          isolation: isolate;
          image-rendering: auto;
          image-rendering: -webkit-optimize-contrast;
        }

        .hero-overlay-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(0, 0, 0, 0.3) 0%,
            rgba(26, 46, 26, 0.7) 50%,
            #1a2e1a 85%
          );
          z-index: 0;
        }

        .hero-orb,
        .hero-orb-1,
        .hero-orb-2 {
          z-index: 1;
        }

        .hero-inner {
          position: relative;
          z-index: 2;
        }

        .hero-stat-num,
        .hero-stat-label {
          color: #fff !important;
        }
      `}</style>

      <section className="hn-section hero">
        <div className="hero-overlay-gradient" />

        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />

        <div className="hero-inner pt-32 md:pt-40">
          <span className="hero-tag">
            <span className="hero-tag-dot" />
            UK's Leading Hijama Training Platform
          </span>
          <h1 className="hero-h1">
            Hijama Course &amp;<br />
            <em>Cupping Therapy</em><br />
            with Hijama Nation
          </h1>
          <p className="hero-sub">Learn Hijama. Book Treatment. Join a Trusted Community.</p>
          <p className="hero-body">
            Hijama Nation is a UK-based platform for people who want to learn Hijama, book cupping therapy,
            or connect with certified practitioners with clear guidance, safe practice, and trusted support.
          </p>
          <div className="hero-divider" />
          <div className="hero-stats">
            {updatedStats.map((s, i) => (
              <React.Fragment key={i}>
                <div>
                  <div className="hero-stat-num">{s.number}</div>
                  <div className="hero-stat-label">{s.label}</div>
                </div>
                {i < updatedStats.length - 1 && <div className="hero-stat-sep" />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}