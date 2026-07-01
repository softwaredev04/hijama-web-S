import React from "react";
import { Link } from "react-router-dom";

export default function FinalCTA({ inView }) {
  return (
    <section className="hn-section bg-[#0a0f1a] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-green-900/10 via-transparent to-green-900/5" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-green-500/5 rounded-full blur-3xl" />
      <div className={`reveal ${inView ? "show" : ""} relative z-10 max-w-4xl mx-auto text-center`}>
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-10 h-px bg-green-500" />
          <span className="text-green-400 text-sm font-medium tracking-widest uppercase">Start Today</span>
          <div className="w-10 h-px bg-green-500" />
        </div>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif text-white leading-tight mb-6">
          Start Your Hijama Learning Journey <span className="text-green-500">Today</span>
        </h2>
        <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-4">
          If you want to learn Hijama in a structured, supported, and responsible way, this
          Online Hijama Certification Course can help you take the next step.
        </p>
        <div className="space-y-2 max-w-md mx-auto text-white/70 text-base md:text-lg leading-relaxed mb-10">
          <p>Learn a meaningful Sunnah-based skill.</p>
          <p>Build confidence.</p>
          <p>Understand safe practice.</p>
          <p>Work toward certification.</p>
          <p className="text-green-400 font-medium">Start your journey as a Hijama student today.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/apply" className="bg-green-600 hover:bg-green-700 text-white font-semibold px-10 py-4 rounded-full transition-all shadow-lg shadow-green-600/30 hover:shadow-green-600/50 hover:scale-105 duration-300 text-lg">
            Apply Now
          </Link>
          <Link to="/courses/curriculum" className="border border-white/30 hover:border-green-400 text-white hover:text-green-400 font-semibold px-10 py-4 rounded-full transition-all duration-300 hover:bg-green-500/10 text-lg">
            View Course Details
          </Link>
        </div>
      </div>
    </section>
  );
}