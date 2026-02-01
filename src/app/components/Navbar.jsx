"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Apply dark mode class to body
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <nav className="fixed w-full z-50 backdrop-blur-xl bg-black/20 dark:bg-black/30">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo with image */}
        <a href="#hero" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-orange-400">
            <img
              src="https://res.cloudinary.com/do9u1b4xx/image/upload/v1769898726/avatars/697162279f1e148f9baf624c.png"
              alt="Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-2xl font-bold tracking-wide text-orange-400">
            Hasnain Saleem
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 font-medium text-gray-200">
          <a
            href="#projects"
            className="hover:text-orange-400 transition-colors"
          >
            Projects
          </a>
          <a
            href="#contact"
            className="hover:text-orange-400 transition-colors"
          >
            Contact
          </a>
            <a
            href="#skills"
            className="hover:text-orange-400 transition-colors"
          >
            Skills & Technologies
          </a>

          {/* Self-made Dark/Light Toggle */}
          <div
            onClick={() => setDark(!dark)}
            className="relative w-12 h-6 bg-gray-600 dark:bg-gray-300 rounded-full cursor-pointer transition"
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 bg-orange-500 rounded-full shadow-md transform transition-transform ${
                dark ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          {/* Toggle */}
          <div
            onClick={() => setDark(!dark)}
            className="relative w-10 h-5 bg-gray-600 dark:bg-gray-300 rounded-full cursor-pointer transition"
          >
            <span
              className={`absolute top-0.5 left-0.5 w-4 h-4 bg-orange-500 rounded-full shadow-md transform transition-transform ${
                dark ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </div>

          {/* Hamburger */}
          <button
            className="text-gray-200"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-black/90 backdrop-blur-xl flex flex-col items-center gap-4 py-4 border-t border-orange-500/20">
          <a
            href="#projects"
            className="hover:text-orange-400 transition-colors text-orange-400 font-medium"
            onClick={() => setMenuOpen(false)}
          >
            Projects
          </a>
          <a
            href="#contact"
            className="hover:text-orange-400 transition-colors text-orange-400 font-medium"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </a>
          <a
            href="#skills"
            className="hover:text-orange-400 transition-colors text-orange-400 font-medium"
            onClick={() => setMenuOpen(false)}
          >
            Skills & Technologies
          </a>
        </div>
      )}
    </nav>
  );
}
