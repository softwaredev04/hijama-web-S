import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// ─── All your existing imports (kept) ──────────────────────────────
import Navbar from "./components/LandingPage/Navbar";
import Hero from "./components/LandingPage/Hero";
import AboutUs from "./components/LandingPage/AboutUs";
import Ticker from "./components/LandingPage/Ticker";
import WhyChooseUs from "./components/LandingPage/WhyChooseUs";
import Programmes from "./components/LandingPage/Programmes";
import VdoSection from "./components/LandingPage/vdoSection";
import Journey from "./components/LandingPage/Journey";
import Process from "./components/LandingPage/Process";
import Instructor from "./components/LandingPage/Instructor";
import Testimonials from "./components/LandingPage/Testimonials";
import Education from "./components/LandingPage/Education";
import Stats from "./components/LandingPage/Stats";
import FAQ from "./components/LandingPage/FAQ";
import Footer from "./components/LandingPage/Footer";
import Divider from "./components/LandingPage/Divider";
import CTA from "./components/LandingPage/CTA";

// ─── NEW: The new Home page (single‑file) ──────────────────────────
import Home from "./pages/Home";

function HomePage() {
  return (
    <main className="font-sans antialiased">
      <Navbar />
      <Hero />
      <AboutUs />
      <Ticker />
      <WhyChooseUs />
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
      <Education />
      <Stats />
      <FAQ />
      <CTA
        variant="community"
        headline="Join the Hijama Nation Community"
        subtext="Connect with thousands of practitioners and students worldwide."
        buttonText="Join Us"
        buttonLink="/community"
      />
      <Divider />
      <Footer />
    </main>
  );
}

// ─── Layout for the new Home page (adds Navbar & Footer) ───────────
function NewHomeLayout() {
  return (
    <>
      <Navbar />
      <Home />
      <Footer />
    </>
  );
}

// ─── NEW: Hijama Course page ──────────────────────────
import HijamaCourse from "./pages/HijamaCourse";

function HijamaCourseLayout() {
  return (
    <>
      <Navbar />
      <HijamaCourse/>
      <Footer />
    </>
  );
}


// ─── 404 page ──────────────────────────────────────────────────────
function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] bg-[#1c3a2a] text-white text-center px-4">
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
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ─── Landing page (old homepage) at root ─── */}
        <Route path="/" element={<HomePage />} />

        {/* ─── New Home page – accessible when user clicks "Home" in navbar ─── */}
        <Route path="/home" element={<NewHomeLayout />} />
        
         {/* ─── New HijamaCourse page – accessible when user clicks "Hijama Course" in navbar ─── */}
        <Route path="/courses/hijama" element={<HijamaCourseLayout />} />


        {/* ─── 404 catch‑all ─── */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

