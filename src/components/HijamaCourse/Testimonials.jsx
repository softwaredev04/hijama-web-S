import React from "react";

export default function StudentTestimonials({ testimonials, inView }) {
  return (
    <section className="hn-section bg-[#0a0f1a]">
      <div className={`reveal ${inView ? "show" : ""}`}>
        <span className="eyebrow eyebrow--green">Testimonials</span>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white leading-tight mb-10">
          What Our <span className="text-green-500">Students Say</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <div key={idx} className="p-6 md:p-8 bg-white/5 rounded-2xl border border-white/5 hover:border-green-500/20 transition-all duration-300 flex flex-col">
              <div className="text-green-500 text-4xl mb-3">“</div>
              <p className="text-white/80 text-sm md:text-base leading-relaxed flex-1">{item.quote}</p>
              <div className="mt-4 pt-4 border-t border-white/10">
                <p className="text-white font-medium">{item.author}</p>
                <p className="text-white/50 text-sm">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}