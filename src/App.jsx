import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import Ticker from "./components/Ticker";
import WhyChooseUs from "./components/WhyChooseUs";
import Programmes from "./components/Programmes";
import VdoSection from "./components/vdoSection";
import Journey from "./components/Journey";
import Process from "./components/Process";
import Instructor from "./components/Instructor";
import Testimonials from "./components/Testimonials";
import Education from "./components/Education";
import Stats from "./components/Stats";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import Divider from "./components/Divider";
import CTA from "./components/CTA";
// The homepage component (all your existing content)
function HomePage() {
  return (
    <main className="font-sans antialiased">
      <Navbar />
      <Hero />
      <AboutUs />
      <Ticker />
      <WhyChooseUs />

      {/* ✅ CTA 1 — after WhyChooseUs */}
      <CTA
        variant="booking"
        headline="Ready to Experience Hijama?"
        subtext="Book a session with a certified Hijama Nation practitioner today."
        buttonText="Book a Session"
        buttonLink="/book"
      />

      <Programmes />
      <VdoSection />
      <Journey />

      {/* ✅ CTA 2 — after Journey */}
      <CTA
        variant="enroll"
        headline="Start Your Hijama Journey"
        subtext="Join our professional training programmes and get certified."
        buttonText="Enroll Now"
        buttonLink="/programmes"
      />

      <Process />
      <Instructor />
      <Testimonials />

      {/* ✅ CTA 3 — after StudentStories */}
      <CTA
        variant="community"
        headline="Join the Hijama Nation Community"
        subtext="Connect with thousands of practitioners and students worldwide."
        buttonText="Join Us"
        buttonLink="/community"
      />

      <Education />
      <Stats />
      <FAQ />
      <Divider />
      <Footer />
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home route – shows your full page */}
        <Route path="/" element={<HomePage />} />

        {/* 404 catch‑all route – shows a simple 404 page */}
        <Route
          path="*"
          element={
            <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white text-center px-4">
              <h1 className="text-6xl font-bold text-green-400 mb-4">404</h1>
              <h2 className="text-2xl font-semibold mb-2">Page Not Found</h2>
              <p className="text-gray-400 mb-6">
                The page you are looking for does not exist.
              </p>
              <Link
                to="/"
                className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-full transition duration-200"
              >
                Go Home
              </Link>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}