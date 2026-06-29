import React, { useState, useEffect } from "react";
import logo from "../assets/logo.png";

// Navigation data – update hrefs as needed
const navItems = [
  {
    label: "Home",
    href: "/",
    subItems: [],
  },
  {
    label: "Course",
    subItems: [
      { label: "Course Overview", href: "/course/overview" },
      { label: "Course Curriculum", href: "/course/curriculum" },
      { label: "Certification Details", href: "/course/certification" },
      { label: "Practical Assessment", href: "/course/assessment" },
      { label: "Student Support", href: "/course/support" },
    ],
  },
  {
    label: "Admission",
    subItems: [
      { label: "How to Apply", href: "/admission/apply" },
      { label: "Course Fees", href: "/admission/fees" },
      { label: "Enrollment Process", href: "/admission/enrollment" },
      { label: "Payment Options", href: "/admission/payment" },
    ],
  },
  {
    label: "Resources",
    subItems: [
      { label: "Blogs", href: "/resources/blogs" },
      { label: "Case Studies", href: "/resources/case-studies" },
      { label: "Certification Guide", href: "/resources/certification-guide" },
      { label: "FAQs", href: "/resources/faqs" },
    ],
  },
  {
    label: "Practitioners",
    subItems: [
      { label: "Certified Hijama Practitioners", href: "/practitioners/certified" },
      { label: "Become a HN Registered Member", href: "/practitioners/register" },
    ],
  },
  {
    label: "Students",
    subItems: [
      { 
        label: "Student Login", 
        href: "https://hijamacertification.com"   // 👈 external link
      },
      { label: "Registered Member Login", href: "/students/member-login" },
    ],
  },
  {
    label: "Academy",
    subItems: [
      { label: "About Us", href: "/academy/about" },
      { label: "Our Instructors", href: "/academy/instructors" },
      { label: "Accreditation / Recognition", href: "/academy/accreditation" },
      { label: "Testimonials", href: "/academy/testimonials" },
      { label: "Contact Us", href: "/academy/contact" },
    ],
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight - 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDropdown = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };

  // Helper to check if a link is external
  const isExternal = (href) => href && href.startsWith("http");

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 py-4 flex items-center justify-between transition-all duration-300 ${
        scrolled ? "bg-black shadow-lg" : "bg-transparent"
      } px-8 md:px-16 lg:px-20`}
    >
      {/* Logo */}
      <div className="flex items-center">
        <img
          src={logo}
          alt="HijamaNation Logo"
          className="h-12 w-auto object-contain"
        />
      </div>

      {/* Desktop Navigation */}
      <ul className="hidden md:flex items-center gap-6 text-white text-sm font-medium">
        {navItems.map((item, index) => (
          <li key={index} className="relative group">
            {item.subItems && item.subItems.length > 0 ? (
              <>
                <button
                  className="flex items-center gap-1 hover:text-green-400 transition-colors duration-200 group"
                  aria-haspopup="true"
                >
                  {item.label}
                  <svg
                    className={`w-3 h-3 mt-0.5 transition-transform duration-200 group-hover:rotate-180`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {/* Animated Dropdown */}
                <div
                  className="absolute left-0 mt-2 w-56 rounded-xl shadow-2xl py-2 
                             bg-white/10 backdrop-blur-md border border-white/10
                             opacity-0 invisible translate-y-2 scale-95 
                             group-hover:opacity-100 group-hover:visible 
                             group-hover:translate-y-0 group-hover:scale-100
                             transition-all duration-300 ease-out
                             origin-top-left"
                >
                  {item.subItems.map((sub, idx) => (
                    <a
                      key={idx}
                      href={sub.href}
                      target={isExternal(sub.href) ? "_blank" : undefined}
                      rel={isExternal(sub.href) ? "noopener noreferrer" : undefined}
                      className="block px-4 py-2.5 text-white hover:bg-green-500/20 hover:text-green-300 
                                 transition-colors duration-150 rounded-md mx-1"
                    >
                      {sub.label}
                    </a>
                  ))}
                </div>
              </>
            ) : (
              <a href={item.href} className="hover:text-green-400 transition-colors">
                {item.label}
              </a>
            )}
          </li>
        ))}
      </ul>

      {/* Desktop CTA Buttons */}
      <div className="hidden md:flex items-center gap-4">
        <a
          href="https://hijamacertification.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-400 font-medium px-4 py-2 rounded-full border border-green-400 hover:bg-green-400/10 transition-all duration-200"
        >
          Student Login
        </a>
        <a
          href="/apply"
          className="bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full 
                     transition-all duration-200 shadow-lg shadow-green-500/30 hover:shadow-green-500/50"
        >
          Apply Now
        </a>
      </div>

      {/* Mobile Hamburger */}
      <button
        className="md:hidden text-white focus:outline-none"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          {menuOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>

      {/* Mobile Menu with animated accordion */}
      <div
        className={`absolute top-full left-0 w-full bg-gray-900/95 backdrop-blur-md 
                    overflow-hidden transition-all duration-300 ease-in-out
                    ${menuOpen ? "max-h-[80vh] py-6 px-8" : "max-h-0 py-0 px-8"}`}
      >
        <div className="flex flex-col gap-3">
          {navItems.map((item, index) => (
            <div key={index}>
              {item.subItems && item.subItems.length > 0 ? (
                <>
                  <button
                    className="flex items-center justify-between w-full text-white text-sm font-medium 
                               hover:text-green-400 transition-colors"
                    onClick={() => toggleDropdown(index)}
                  >
                    {item.label}
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${
                        openDropdown === index ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                  {/* Animated sub-menu with max-height */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      openDropdown === index ? "max-h-96 mt-2" : "max-h-0"
                    }`}
                  >
                    <div className="ml-3 border-l-2 border-green-500 pl-3 flex flex-col gap-2">
                      {item.subItems.map((sub, idx) => (
                        <a
                          key={idx}
                          href={sub.href}
                          target={isExternal(sub.href) ? "_blank" : undefined}
                          rel={isExternal(sub.href) ? "noopener noreferrer" : undefined}
                          className="text-white/80 text-sm hover:text-green-400 transition-colors py-1"
                        >
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <a
                  href={item.href}
                  className="text-white text-sm font-medium hover:text-green-400 transition-colors"
                >
                  {item.label}
                </a>
              )}
            </div>
          ))}
          <hr className="border-white/10" />
          <a
            href="https://hijamacertification.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-400 font-medium px-4 py-2 rounded-full border border-green-400 text-center hover:bg-green-400/10 transition-colors"
          >
            Student Login
          </a>
          <a
            href="/apply"
            className="bg-green-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full 
                       text-center hover:bg-green-600 transition-colors"
          >
            Apply Now
          </a>
        </div>
      </div>
    </nav>
  );
}