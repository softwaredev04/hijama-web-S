import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function CourseFees({ inView }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-green-50 via-green-100 to-white pl-8 pr-0 md:pl-16 lg:pl-20 py-20 md:py-24">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(#16a34a_0.8px,transparent_1px)] [background-size:20px_20px] opacity-30"></div>
      <div className="absolute inset-0 bg-[linear-gradient(45deg,#16a34a_0%,transparent_50%)] opacity-10"></div>
      
      {/* Floating Accent Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-green-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-green-300/20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className={`reveal ${inView ? "show" : ""}`}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-12"
          >
            <span className="eyebrow eyebrow--green inline-block px-6 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold tracking-widest mb-6">
              TRANSPARENT PRICING
            </span>
            
            <h2 className="text-5xl md:text-6xl font-serif text-green-950 leading-[1.1] tracking-tight mb-8">
              Course Fees &amp; <span className="text-green-600">Flexible Payment Options</span>
            </h2>
            
            <div className="max-w-3xl mx-auto">
              <p className="text-green-700/80 text-lg md:text-xl leading-relaxed">
                We believe in complete transparency. Know exactly what you're investing in — from comprehensive course content to dedicated support and industry-recognized certification.
              </p>
            </div>
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid md:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <motion.div 
              className="md:col-span-7 space-y-8"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="prose prose-green max-w-none">
                <p className="text-green-700/90 text-[17px] leading-relaxed">
                  Before enrolling, students should clearly understand the course fee, what is included, payment options, certification requirements, student support, course access, and assessment methods.
                </p>
                
                <div className="pt-6 border-t border-green-200 flex flex-wrap gap-x-8 gap-y-4 text-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="font-medium text-green-800">Full lifetime access</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="font-medium text-green-800">Industry certification</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="font-medium text-green-800">Premium support</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="font-medium text-green-800">Flexible payments</span>
                  </div>
                </div>
              </div>

              {/* Call to Action */}
              <motion.div 
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link 
                  to="/courses/fees" 
                  className="group inline-flex items-center gap-4 bg-green-700 hover:bg-green-800 text-white px-10 py-5 rounded-2xl font-semibold text-lg transition-all duration-300 shadow-xl shadow-green-900/20 hover:shadow-2xl hover:shadow-green-900/30"
                >
                  Explore Full Pricing &amp; Plans
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </motion.div>
            </motion.div>

            {/* Right Visual / Pricing Teaser */}
            <motion.div 
              className="md:col-span-5"
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, type: "spring", stiffness: 80 }}
            >
              <div className="bg-white rounded-3xl shadow-2xl shadow-green-950/10 p-8 border border-green-100 relative overflow-hidden">
                {/* Bomb / Pop Animation Element */}
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center shadow-xl">
                  <motion.div
                    animate={{ 
                      scale: [1, 1.15, 1],
                      rotate: [0, 8, -8, 0]
                    }}
                    transition={{ 
                      duration: 2.5, 
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                    className="text-4xl"
                  >
                    💎
                  </motion.div>
                </div>

                <div className="space-y-6">
                  <div>
                    <div className="uppercase tracking-[2px] text-green-600 text-xs font-mono mb-1">STARTING FROM</div>
                    <div className="text-6xl font-semibold text-green-950 tracking-tighter">$497</div>
                    <div className="text-green-600 font-medium">one-time or 4 payments of $139</div>
                  </div>

                  <div className="h-px bg-gradient-to-r from-transparent via-green-200 to-transparent my-6"></div>

                  <ul className="space-y-4 text-sm text-green-700">
                    {[
                      "Complete course curriculum",
                      "All downloadable resources",
                      "Private community access",
                      "1:1 mentoring session",
                      "Certificate of completion",
                      "30-day money-back guarantee"
                    ].map((item, i) => (
                      <motion.li 
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * i }}
                        className="flex items-start gap-3"
                      >
                        <span className="text-green-500 mt-1">✓</span>
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}