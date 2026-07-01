import React from "react";

export default function WhyChoose({ reasons, inView }) {
  return (
    <section className="hn-section bg-black">
      <div className={`reveal ${inView ? "show" : ""}`}>
        <span className="eyebrow eyebrow--green">Why Choose</span>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white leading-tight mb-10">
          Why Choose This <span className="text-green-500">Hijama Course</span>?
        </h2>
        <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-3xl mb-10">
          Students choose this Hijama course because it is designed to provide a clear, supported,
          and responsible learning experience.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reasons.map((item, idx) => (
            <div key={idx} className="p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-green-500/30 transition-all duration-300 hover:bg-white/10 group">
              <h3 className="text-lg md:text-xl font-serif text-green-400 mb-2 group-hover:text-green-300 transition-colors">
                {item.title}
              </h3>
              <p className="text-white/70 text-sm md:text-base leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}