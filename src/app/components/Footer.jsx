"use client";

import { Github, Facebook, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="flex flex-col items-center gap-4 py-10 bg-gradient-to-t from-black via-orange-950 to-black/80">
      {/* Social Icons */}
      <div className="flex gap-6 text-orange-400">
        <a
          href="https://github.com/Hasnain125"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-orange-300 transition transform hover:scale-110"
        >
          <Github size={24} />
        </a>
        <a
          href="https://facebook.com/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-orange-300 transition transform hover:scale-110"
        >
          <Facebook size={24} />
        </a>
        <a
          href="https://linkedin.com/in/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-orange-300 transition transform hover:scale-110"
        >
          <Linkedin size={24} />
        </a>
        <a
          href="mailto:yourmail@example.com"
          className="hover:text-orange-300 transition transform hover:scale-110"
        >
          <Mail size={24} />
        </a>
      </div>

      {/* Copyright */}
      <p className="text-sm text-gray-400 mt-2">
        © 2026 Hasnian Saleem
      </p>

      {/* Soft Glow Effect */}
      <div className="absolute inset-x-0 bottom-0 h-20 bg-orange-500/10 blur-3xl -z-10" />
    </footer>
  );
}
